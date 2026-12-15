---
layout: post
title: Mention Node in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Mention node in the TypeScript Headless Editor, including options, the insertMention command, paste policy, and HTML output.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Mention Node in TypeScript Headless Editor

The `mentionExtension` registers the `mention` node, an inline node that cannot be edited character by character. A mention stores an `id`, a `label`, and a `kind`. It contributes the `insertMention` command and handles `Backspace` and `Delete` next to a mention.

The extension does not detect the trigger character, show a suggestion list, or look up users. Your application does that, for example with the Syncfusion Mention control, and then calls `insertMention` with the chosen item.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, basicExtensions, mentionExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [basicExtensions, mentionExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Node attributes

| Attribute | Type | Default | Description |
|-----------|------|---------|-------------|
| `id` | `string` | Required | Application-defined identity, such as a user ID. |
| `label` | `string` | Required | Display text without the trigger character. |
| `kind` | `string` | `'user'` | Mention category. It is left out of the output while it is `'user'`. |

## Configure the extension

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `char` | `string` | `'@'` | Character shown before the label and used in plain-text output. The stored label never contains it. |
| `maxIdLength` | `number` | `256` | Maximum length of `id`. |
| `maxLabelLength` | `number` | `256` | Maximum length of `label`. |
| `validateId` | `(id: string) => boolean` | Not set | Checks the format or length of an `id`. It does not check permissions or whether the user exists. |
| `pastePolicy` | `'text' \| 'trusted'` | `'text'` | How mention spans in pasted HTML are treated. See [Paste policy](#paste-policy). |
| `isTrustedSource` | `(html: string) => boolean` | Not set | Decides whether pasted HTML is trusted. Used when `pastePolicy` is `'trusted'`. |
| `allowedMarks` | `string[]` | `['trackedInsertion', 'trackedDeletion', 'commentThread']` | Marks allowed on a mention. All other marks, such as bold, italic, or link, are removed from mentions. |
| `ariaLabel` | `(label: string, kind: string) => string` | `(label) => 'Mention: ' + label` | Text that screen readers announce for a mention. Use it to localize the label. |

```ts
const editor = HeadlessEditor.create({
    extensions: [
        basicExtensions,
        mentionExtension.configure({
            char: '#',
            maxLabelLength: 64,
            validateId: (id: string) => /^user-\d+$/.test(id),
            ariaLabel: (label: string) => `Erwähnung: ${label}`
        })
    ]
});
```

## Commands

| Command | Description |
|---------|-------------|
| `insertMention(payload)` | Replaces a range, normally the typed query, with one mention node in a single transaction. Returns `false` when it makes no change. |

The payload has these properties:

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | `string` | Yes | Application-defined identity. |
| `label` | `string` | Yes | Display label without the trigger character. |
| `kind` | `string` | No | Mention kind. Defaults to `'user'`. |
| `range` | `{ from: number; to: number }` | No | Range to replace. `from` is inclusive and `to` is exclusive. When omitted, the current selection is replaced. |
| `expectedText` | `string` | No | Text the range must still contain, such as `'@mani'`. If the live text differs, the command does nothing. |

```ts
const inserted = editor.commands.insertMention({
    id: 'user-123',
    label: 'Manikandan',
    range: { from: 7, to: 12 },
    expectedText: '@mani'
});
```

Pass `expectedText` whenever you pass `range`. If the user typed or moved the cursor after you captured the query, the range is stale, and the check stops the command from replacing the wrong text.

The command returns `false` and leaves the document unchanged when:

- The `id` or `label` is invalid, or exceeds its length limit, or `validateId` rejects the `id`.
- The range is out of bounds or crosses more than one text block.
- `expectedText` does not match the text in the range.
- The position is inside a code block, inline code, or a link.

After the insert, the caret sits immediately after the mention and the mention does not inherit the formatting typed around it. One undo removes the mention and does not restore the typed query.

Use `editor.can()` to check a payload before running it:

```ts
const payload = { id: 'user-123', label: 'Manikandan' };

if (editor.can().insertMention(payload)) {
    editor.commands.insertMention(payload);
}
```

## Connect a suggestion list

The demo uses the Syncfusion `Mention` control for the list. It finds the `@query` before the caret, then calls `insertMention` from the control's `select` event. It sets `args.cancel = true` so the control does not insert text itself.

```ts
import { HeadlessEditor, InsertMentionPayload } from '@syncfusion/ej2-headless-editor';

// `query` holds the range and text captured from the current selection,
// for example { range: { from: 7, to: 12 }, expectedText: '@mani' }.
function onMentionSelect(args: { cancel: boolean; itemData: { id: string; label: string } }): void {
    args.cancel = true;
    const payload: InsertMentionPayload = {
        id: args.itemData.id,
        label: args.itemData.label,
        range: query.range,
        expectedText: query.expectedText
    };
    if (!editor.commands.insertMention(payload)) {
        console.warn('Mention insertion was rejected; the query may have changed.');
    }
}
```

The demo finds the query by matching the text before the caret against `/(?:^|[\s({])(@[a-zA-Z0-9._-]*)$/`, then uses `editor.getSelection()` to compute `from` as the caret position minus the query length. Adjust the pattern if you change `char`.

## Keyboard shortcuts

| Action | Windows | Mac |
|--------|---------|-----|
| Remove the mention before the caret | <kbd>Backspace</kbd> | <kbd>Backspace</kbd> |
| Remove the mention after the caret | <kbd>Delete</kbd> | <kbd>Delete</kbd> |

Both keys act only when the selection is a cursor next to a mention. They remove the whole mention in one step through the `deleteRange` command.

## HTML output

A mention renders as a `span` with a `data-mention-id` attribute:

```html
<span data-mention-id="user-123">@Manikandan</span>
```

When `kind` is not `'user'`, the span also has `data-mention-kind`. The HTML contains no classes.

When you parse HTML, a `span[data-mention-id]` becomes a mention node if its `id` and label are valid. Invalid spans fall back to plain text.

In a mounted editor, each mention renders as a non-editable `span` with the class `e-mention-node`. The visible text is hidden from assistive technology, and a visually hidden element holds the `ariaLabel` text. A selected mention gets the class `e-mention-node-selected`.

## Paste policy

HTML and JSON can be edited by anyone, so a pasted mention span is not proof that the mention is real.

| `pastePolicy` | Behavior |
|---------------|----------|
| `'text'` (default) | Mention spans from external HTML paste as plain text. Content copied from an editor with the same schema keeps its mention nodes. |
| `'trusted'` | Mention spans are kept only when `isTrustedSource(html)` returns `true`. |

```ts
mentionExtension.configure({
    pastePolicy: 'trusted',
    isTrustedSource: (html: string) => html.includes('data-internal-source')
});
```

## Security

A mention is a display claim, not an authorization check. Validate the `id`, the user's permissions, and notification eligibility on your server. Do not trust the `id` in stored HTML or JSON.
