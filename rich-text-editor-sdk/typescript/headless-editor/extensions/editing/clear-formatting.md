---
layout: post
title: Clear Formatting in TypeScript Headless Editor | Syncfusion
description: Learn how to use the Clear Formatting extension in the TypeScript Headless Editor, including the clearFormatting command, its options, and the shortcut.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Clear Formatting in TypeScript Headless Editor

The `clearFormattingExtension` removes formatting from the current selection. It contributes the `clearFormatting` command and a keyboard shortcut. It does not add any node, mark, or DOM rendering to the schema.

By default the command removes inline marks only. Pass `clearNodes: true` to also reset block nodes, such as headings and lists, to plain paragraphs.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, basicExtensions, clearFormattingExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [basicExtensions, clearFormattingExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

The extension has no configurable options.

## Commands

| Command | Description |
|---------|-------------|
| `clearFormatting(payload?)` | Removes formatting from the current selection. |

The optional payload accepts these properties:

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `clearMarks` | `boolean` | `true` | Removes inline marks from the selection. |
| `clearNodes` | `boolean` | `false` | Resets eligible block nodes to the default node type and lifts them out of wrapper nodes. |

A third boolean property defaults to `false`. When `true`, the command also removes marks that it normally keeps. The `link` mark is the only mark kept by default. The last example below shows the property name.

```ts
// Remove marks (bold, italic, color, and so on). Links are kept.
editor.commands.clearFormatting();

// Remove marks and reset blocks.
editor.commands.clearFormatting({ clearNodes: true });

// Reset blocks only.
editor.commands.clearFormatting({ clearMarks: false, clearNodes: true });

// Remove marks, including links (the ignoreClearable property).
editor.commands.clearFormatting({ ignoreClearable: true });
```

If both `clearMarks` and `clearNodes` are `false`, the command does nothing.

The command can run when text is selected or when the cursor is inside a text block. Check this before enabling a toolbar button:

```ts
if (editor.can().clearFormatting()) {
    editor.commands.clearFormatting();
}
```

### Behavior details

- With a collapsed cursor, marks are removed from the whole run of text that carries the mark at the cursor.
- With `clearNodes`, the command skips the `document`, `text`, `hard_break`, `horizontalRule`, `image`, `imageInline`, and `table` nodes.
- With `clearNodes`, a text block is reset to a `paragraph` with default attributes when a paragraph is allowed at that position.

## Keyboard shortcut

| Action | Windows | Mac |
|--------|---------|-----|
| Clear Formatting | <kbd>Ctrl</kbd> + <kbd>\\</kbd> | <kbd>⌘</kbd> + <kbd>\\</kbd> |

The shortcut runs `clearFormatting()` with the default payload, so it removes marks only.
