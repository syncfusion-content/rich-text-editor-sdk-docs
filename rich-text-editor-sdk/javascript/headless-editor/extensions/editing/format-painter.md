---
layout: post
title: Format Painter in JavaScript Headless Editor | Syncfusion
description: Learn how to configure the Format Painter extension in the JavaScript Headless Editor, including commands, filters, keyboard shortcuts, storage, and events.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Format Painter in JavaScript Headless Editor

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

```js
var editor = ej.headlesseditor.HeadlessEditor.create({
  extensions: [ej.headlesseditor.basicExtensions, ej.headlesseditor.formatPainterExtension]
});

editor.mount(document.getElementById('editor'));
```

## Configure the extension

| Option | Default | Description |
|--------|---------|-------------|
| `include` | Not set | Narrows what can be copied and painted. An object with `marks`, `blocks`, and `attributes`. See [Filter what is painted](#filter-what-is-painted). |
| `exclude` | `{ marks: ['link', 'commentThread', 'trackedDeletion'] }` | Marks, blocks, and attributes that are never copied or overwritten. Uses the same object shape as `include`. |
| `filter` | Not set | Function for the final per-item check. Return `false` to skip an item. |
| `shortcuts` | `{ copy: 'Mod-Alt-c', paste: 'Mod-Alt-v' }` | Key bindings, as an object with optional `copy` and `paste` key strings. Set a value to `false` to leave the action unbound. |
| `escape` | `'stop'` | What the Escape key does while a painter mode is active. Allowed values: `'stop'`, `'clear'`, `'none'`. |
| `autoApplyOn` | `'none'` | Controls automatic pasting. Allowed values: `'pointerup'`, `'none'`. Use `'pointerup'` to paste after the user finishes a mouse selection (primary button) while a mode is active. |
| `activeAttribute` | `'data-format-painter'` | Attribute set on the mounted editor root while a mode is active. Its value is the mode. Set `false` to disable it. |

```js
var editor = ej.headlesseditor.HeadlessEditor.create({
  extensions: [
    ej.headlesseditor.basicExtensions,
    ej.headlesseditor.formatPainterExtension.configure({
      autoApplyOn: 'pointerup', // 'pointerup' or 'none'
      escape: 'clear',
      shortcuts: { copy: 'Alt-Shift-c', paste: 'Alt-Shift-v' }
    })
  ]
});
```

### Filter what is painted

`include`, `exclude`, and `filter` are applied in that order. `include` narrows the candidates, `exclude` removes items from the remainder, and `filter` has the final decision.

The `include` and `exclude` objects have three optional properties:

| Property | Description |
|----------|-------------|
| `marks` | Array of mark names, such as `bold` or `textStyle`. |
| `blocks` | Array of block names, such as `heading` or `blockquote`. `'*'` matches every block. |
| `attributes` | Object that maps a mark or block name to an array of attribute keys, such as `{ textStyle: ['color'] }`. |

Without `include.blocks`, the painter handles `paragraph`, `heading`, `bulletList`, `orderedList`, and `taskList`. Add `blockquote` or `codeBlock` to `include.blocks` to paint them too.

```js
ej.headlesseditor.formatPainterExtension.configure({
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

The `filter` callback receives an item object with these properties:

| Property | Description |
|----------|-------------|
| `kind` | Whether the item is an inline mark or a block. Allowed values: `'mark'`, `'block'`. |
| `type` | Mark or block type name. |
| `attrs` | Attributes being copied or applied. |

```js
ej.headlesseditor.formatPainterExtension.configure({
  filter: function (item) {
    return !(item.kind === 'mark' && item.type === 'underline');
  }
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

```js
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

| Property | Description |
|----------|-------------|
| `mode` | Current painter mode. Allowed values: `'idle'`, `'once'`, `'sticky'`. |
| `copied` | Last copied format, kept after painting. `null` when nothing is copied. |

The copied format has `marks` (an array of `{ type, attrs }`) and `block` (paragraph, heading, or code block data: `type`, `level`, `align`, `indent`, `lineHeight`, `list`, `wrapper`), or `null` when no block format applies.

```js
var storage = editor.storage.formatPainter;
console.log(storage.mode, storage.copied);
```

## Events

Subscribe with `editor.on()`. Import the event names as constants.

| Event | Constant | Raised when |
|-------|----------|-------------|
| `formatPainterModeChange` | `FORMAT_PAINTER_MODE_CHANGE` | The mode changes. |
| `formatPainted` | `FORMAT_PAINTED` | `pasteFormat` applies a format. |

```js
editor.on(ej.headlesseditor.FORMAT_PAINTER_MODE_CHANGE, function (args) {
  console.log(args.previousMode + ' -> ' + args.mode);
});

editor.on(ej.headlesseditor.FORMAT_PAINTED, function (args) {
  console.log('Painted marks:', args.marks);
});
```
