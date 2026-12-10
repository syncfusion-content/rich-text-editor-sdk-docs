---
layout: post
title: Format Painter in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to copy formatting from one part of the content and apply it to another with the format painter in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Format Painter in TypeScript Modern Rich Text Editor

The format painter copies the formatting of the text at the cursor and applies it to other text. Load `formatPainterExtension`, which is also part of `standardExtension`, and add the `FormatPainter` toolbar item.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Copy and apply formatting with the format painter

```typescript
import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    toolbarSettings: { items: ['Bold', 'Italic', 'FontColor', '|', 'FormatPainter'] }
});
editor.appendTo('#editor');
```

1. Place the cursor in text that has the formatting you want.
2. Click **Format Painter**.
3. Select the text to format. The formatting is applied, and the format painter turns off.

## Apply copied formatting multiple times

Double-click **Format Painter** to keep it on (sticky mode). You can then apply the formatting to several selections. Click the item again to turn it off. While the format painter is on, the toolbar item shows as pressed and the editor uses a brush cursor.

## Copy and apply formatting with the keyboard

| Shortcut | Action |
| --- | --- |
| Alt + Shift + C | Copies the formatting at the cursor without turning on paint mode |
| Alt + Shift + V | Applies the copied formatting to the selection |

## Choose which formats the format painter copies

`formatPainterSettings` sets which marks, blocks and attributes are copied, with `include` and `exclude` lists. The settings are read when the editor is created.

| Field | Description |
| --- | --- |
| `marks` | Mark names, such as `bold` or `textStyle` |
| `blocks` | Block names, such as `heading` or `blockquote`. `'*'` matches every block |
| `attributes` | Attribute names per mark or block, such as `{ textStyle: ['color'] }` |

```typescript
import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    formatPainterSettings: {
        exclude: { blocks: ['*'], attributes: { textStyle: ['fontSize'] } }
    },
    toolbarSettings: { items: ['FormatPainter'] }
});
editor.appendTo('#editor');
```

N> Links, comments and tracked deletions are never copied.

## Use format painter commands

| Command | Description |
| --- | --- |
| `copyFormat(mode)` | Copies the formatting at the cursor. `mode` is `'once'` (default) or `'sticky'` |
| `pasteFormat()` | Applies the copied formatting to the selection |
| `stopFormatPainter()` | Turns the format painter off |
| `clearCopiedFormat()` | Discards the copied formatting |

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().copyFormat('sticky').apply();
editor.commands().pasteFormat().apply();
editor.commands().stopFormatPainter().apply();
```

## Handle format painter events

| Event | Raised | Arguments |
| --- | --- | --- |
| `formatPainterStateChange` | When the mode changes between `idle`, `once` and `sticky` | `previousMode`, `mode`, `hasCopiedFormat` |
| `formatPainted` | After the copied formatting is applied | `ranges`, `marks`, `blockApplied`, `mode` |

```typescript
import {
    RichTextEditorUI, standardExtension, FormatPainterStateChangeEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    formatPainterStateChange: (args: FormatPainterStateChangeEventArgs) => {
        console.log(`Format painter: ${args.previousMode} -> ${args.mode}`);
    }
});
editor.appendTo('#editor');
```

## See also

* [Clear formatting](./clear-format)
* [Font and color](./font-and-color)
