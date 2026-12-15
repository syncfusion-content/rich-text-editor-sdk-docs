---
layout: post
title: Format Painter in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Format Painter extension in the TypeScript Headless Editor, including copy and paste commands, filtering, keyboard shortcuts, storage, and events.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Format Painter in TypeScript Headless Editor

The `formatPainterExtension` copies the inline and block formatting at the selection and applies it to another selection. It adds no nodes or marks to the schema. It stores the copied format in the editor's storage, contributes four commands and two keyboard shortcuts, and publishes events when the painter mode changes and when a format is applied.

The extension supports these modes:

| Mode | Meaning |
|------|---------|
| `idle` | No painting is active. |
| `once` | The next paste applies the format, then the mode returns to `idle`. |
| `sticky` | Each paste applies the format and the mode stays `sticky` until you stop it. |

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, basicExtensions, formatPainterExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [basicExtensions, formatPainterExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Configure the extension

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `include` | `FormatPainterFilter` | Not set | Narrows what can be copied and painted. |
| `exclude` | `FormatPainterFilter` | `{ marks: ['link', 'commentThread', 'trackedDeletion'] }` | Marks, blocks, and attributes that are never copied or overwritten. |
| `filter` | `(item: FormatPainterFilterItem) => boolean` | Not set | Final per-item check. Return `false` to skip an item. |
| `shortcuts` | `{ copy?: string \| false; paste?: string \| false }` | `{ copy: 'Mod-Alt-c', paste: 'Mod-Alt-v' }` | Key bindings. Set a value to `false` to leave the action unbound. |
| `escape` | `'stop' \| 'clear' \| 'none'` | `'stop'` | What the Escape key does while a painter mode is active. |
| `autoApplyOn` | `'pointerup' \| 'none'` | `'none'` | With `'pointerup'`, the painter pastes after the user finishes a mouse selection (primary button) while a mode is active. |
| `activeAttribute` | `string \| false` | `'data-format-painter'` | Attribute set on the mounted editor root while a mode is active. Its value is the mode. Set `false` to disable it. |

```ts
const editor = HeadlessEditor.create({
    extensions: [
        basicExtensions,
        formatPainterExtension.configure({
            autoApplyOn: 'pointerup',
            escape: 'clear',
            shortcuts: { copy: 'Alt-Shift-c', paste: 'Alt-Shift-v' }
        })
    ]
});
```

### Filter what is painted

`include`, `exclude`, and `filter` are applied in that order. `include` narrows the candidates, `exclude` removes items from the remainder, and `filter` has the final decision.

`FormatPainterFilter` has three optional properties:

| Property | Type | Description |
|----------|------|-------------|
| `marks` | `string[]` | Mark names, such as `bold` or `textStyle`. |
| `blocks` | `string[]` | Block names, such as `heading` or `blockquote`. `'*'` matches every block. |
| `attributes` | `Record<string, string[]>` | Attribute keys per mark or block name, such as `{ textStyle: ['color'] }`. |

Without `include.blocks`, the painter handles `paragraph`, `heading`, `bulletList`, `orderedList`, and `taskList`. Add `blockquote` or `codeBlock` to `include.blocks` to paint them too.

```ts
formatPainterExtension.configure({
    // Also paint blockquote and code block formatting.
    include: {
        blocks: ['paragraph', 'heading', 'bulletList', 'orderedList', 'taskList', 'blockquote', 'codeBlock']
    },
    // Keep the target's text color.
    exclude: {
        attributes: { textStyle: ['color'] }
    }
});
```

Setting `exclude` replaces the default excluded marks. Include `link` in `exclude.marks` if you still want links left alone.

The `filter` callback receives a `FormatPainterFilterItem`:

| Property | Type | Description |
|----------|------|-------------|
| `kind` | `'mark' \| 'block'` | Whether the item is an inline mark or a block. |
| `type` | `string` | Mark or block type name. |
| `attrs` | `Record<string, unknown>` | Attributes being copied or applied. |

```ts
formatPainterExtension.configure({
    filter: (item) => !(item.kind === 'mark' && item.type === 'underline')
});
```

## Commands

| Command | Description |
|---------|-------------|
| `copyFormat(payload?)` | Captures the formatting at the selection or cursor. Returns `true` when it ran. |
| `pasteFormat()` | Applies the copied format to the current selection in one transaction. |
| `stopFormatPainter()` | Sets the mode to `idle` and keeps the copied format. |
| `clearCopiedFormat()` | Sets the mode to `idle` and discards the copied format. |

`copyFormat` accepts an optional `mode` in its payload:

| `mode` | Result |
|--------|--------|
| `'once'` (also used when no payload is given) | Copies and sets the mode to `once`. |
| `'sticky'` | Copies and sets the mode to `sticky`. |
| `'none'` | Copies and sets the mode to `idle`, so you paste later with `pasteFormat()`. |

```ts
// Copy and paint one target.
editor.commands.copyFormat({ mode: 'once' });
editor.commands.pasteFormat();

// Copy and keep painting until stopped.
editor.commands.copyFormat({ mode: 'sticky' });
editor.commands.stopFormatPainter();

// Discard the copied format.
editor.commands.clearCopiedFormat();
```

Use `editor.can()` to check whether a command is available:

| Command | Available when |
|---------|----------------|
| `copyFormat` | The selection includes a text block. |
| `pasteFormat` | A format has been copied, and the selection is a cursor or includes a text block. A copied task list is not pasteable if the schema has no `taskList` node. |
| `stopFormatPainter` | The mode is not `idle`. |
| `clearCopiedFormat` | A format is copied or the mode is not `idle`. |

All four commands are unavailable when the editor is read-only.

`pasteFormat` applies block formatting (alignment, indentation, line height, list type, and `blockquote` wrapper where included) as well as marks. Line height and alignment are carried only when the matching extensions are registered, for example [Line Height](./line-height.md) and [Text Align](./text-align.md).

## Keyboard shortcuts

| Action | Windows | Mac | Option |
|--------|---------|-----|--------|
| Copy format (mode `none`) | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd> | <kbd>⌘</kbd> + <kbd>Alt</kbd> + <kbd>C</kbd> | `shortcuts.copy` |
| Paste format | <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>V</kbd> | <kbd>⌘</kbd> + <kbd>Alt</kbd> + <kbd>V</kbd> | `shortcuts.paste` |
| Stop or clear painting | <kbd>Esc</kbd> | <kbd>Esc</kbd> | `escape` |

The copy shortcut runs `copyFormat({ mode: 'none' })`, so it does not arm the painter. Escape runs `stopFormatPainter()` for `escape: 'stop'` and `clearCopiedFormat()` for `escape: 'clear'`. It does nothing when the mode is `idle`.

## Storage

The extension stores its state in `editor.storage.formatPainter`.

| Property | Type | Description |
|----------|------|-------------|
| `mode` | `'idle' \| 'once' \| 'sticky'` | Current painter mode. |
| `copied` | `CopiedFormat \| null` | Last copied format, kept after painting. |

`CopiedFormat` has `marks` (an array of `{ type, attrs }`) and `block` (paragraph, heading, or code block data: `type`, `level`, `align`, `indent`, `lineHeight`, `list`, `wrapper`), or `null` when no block format applies.

```ts
import type { FormatPainterStorage } from '@syncfusion/ej2-headless-editor';

const storage = editor.storage.formatPainter as FormatPainterStorage;
console.log(storage.mode, storage.copied);
```

## Events

Subscribe with `editor.on()`. Import the event names as constants.

| Event | Constant | Payload | Raised when |
|-------|----------|---------|-------------|
| `formatPainterModeChange` | `FORMAT_PAINTER_MODE_CHANGE` | `FormatPainterModeChangeEventArgs` | The mode changes. |
| `formatPainted` | `FORMAT_PAINTED` | `FormatPaintedEventArgs` | `pasteFormat` applies a format. |

`FormatPainterModeChangeEventArgs`:

| Property | Type | Description |
|----------|------|-------------|
| `previousMode` | `FormatPainterMode` | Mode before the change. |
| `mode` | `FormatPainterMode` | Mode after the change. |
| `hasCopiedFormat` | `boolean` | Whether a copied format is retained. |

`FormatPaintedEventArgs`:

| Property | Type | Description |
|----------|------|-------------|
| `ranges` | `Array<{ from: number; to: number }>` | Document ranges that received inline formatting. |
| `marks` | `string[]` | Mark names applied. |
| `blockApplied` | `boolean` | Whether block formatting was applied. |
| `mode` | `FormatPainterMode` | Mode after applying. |

```ts
import {
    FORMAT_PAINTER_MODE_CHANGE,
    FORMAT_PAINTED,
    FormatPainterModeChangeEventArgs,
    FormatPaintedEventArgs
} from '@syncfusion/ej2-headless-editor';

editor.on<FormatPainterModeChangeEventArgs>(FORMAT_PAINTER_MODE_CHANGE, (args) => {
    console.log(`${args.previousMode} -> ${args.mode}`);
});

editor.on<FormatPaintedEventArgs>(FORMAT_PAINTED, (args) => {
    console.log('Painted marks:', args.marks);
});
```

## Build a toolbar button

The extension has no toolbar. Wire a button to the commands and use the mode event to show its state. This sketch copies once on a click and resets the button when painting ends:

```ts
const button = document.getElementById('painter') as HTMLButtonElement;

button.addEventListener('click', () => {
    if (editor.storage.formatPainter.mode === 'idle') {
        editor.commands.copyFormat({ mode: 'once' });
    } else {
        editor.commands.stopFormatPainter();
    }
});

editor.on<FormatPainterModeChangeEventArgs>(FORMAT_PAINTER_MODE_CHANGE, (args) => {
    button.classList.toggle('active', args.mode !== 'idle');
});
```

Set `autoApplyOn: 'pointerup'` so the format is applied as soon as the user finishes selecting the target text. The `data-format-painter` attribute on the editor root lets you style the cursor while painting, for example with the selector `[data-format-painter]`.
