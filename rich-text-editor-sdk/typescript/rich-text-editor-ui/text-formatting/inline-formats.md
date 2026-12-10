---
layout: post
title: Inline Text Formatting in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to apply bold, italic, underline, strikethrough, subscript, superscript, inline code and text case in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Inline Text Formatting in TypeScript Modern Rich Text Editor

Inline formats change the look of selected text within a paragraph. Users apply them from the toolbar, the quick toolbar or the keyboard, and you can apply them from code.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Format | Toolbar item | Extension | Shortcut (Windows) |
| --- | --- | --- | --- |
| Bold | `Bold` | `boldExtension` (basic) | Ctrl + B |
| Italic | `Italic` | `italicExtension` (basic) | Ctrl + I |
| Underline | `Underline` | `underlineExtension` (basic) | Ctrl + U |
| Strikethrough | `Strikethrough` | `strikeThroughExtension` (basic) | Ctrl + Shift + S |
| Inline code | `InlineCode` | `inlineCodeExtension` (basic) | Ctrl + E |
| Subscript | `Subscript` | `subscriptExtension` (standard) | Ctrl + = |
| Superscript | `Superscript` | `superscriptExtension` (standard) | Ctrl + Shift + = |
| Uppercase | `UpperCase` | `toUpperCaseExtension` (standard) | Ctrl + Shift + U |
| Lowercase | `LowerCase` | `toLowerCaseExtension` (standard) | Ctrl + Shift + L |

On macOS, use Cmd in place of Ctrl.

## Apply bold, italic, underline and strikethrough

These formats are part of the basic preset, so the default editor already has them.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: { items: ['Bold', 'Italic', 'Underline', 'Strikethrough'] }
});
editor.appendTo('#editor');
```

## Apply subscript and superscript

```typescript
import { RichTextEditorUI, basicExtension, subscriptExtension, superscriptExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, subscriptExtension, superscriptExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Subscript', 'Superscript'] }
});
editor.appendTo('#editor');
```

## Format text as inline code

`InlineCode` shows the selected text in a monospace font, for short code fragments inside a sentence. For multi-line code, use a [code block](../block-formatting/code-block).

## Change text case to uppercase or lowercase

`UpperCase` and `LowerCase` change the letters of the selected text. Unlike a style, the change is made to the text itself.

```typescript
import { RichTextEditorUI, basicExtension, toUpperCaseExtension, toLowerCaseExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, toUpperCaseExtension, toLowerCaseExtension],
    toolbarSettings: { items: ['UpperCase', 'LowerCase'] }
});
editor.appendTo('#editor');
```

## Apply inline formats programmatically

Use `commands()` to apply a format to the current selection. Each command returns a promise that resolves when the command finishes.

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().bold().apply();
editor.commands().italic().apply();
editor.commands().superscript().apply();
editor.commands().uppercase().apply();
editor.commands().inlineCode().apply();
```

## Apply inline formats with Markdown shortcuts

With auto-format on (the default), typing Markdown syntax applies the format, for example `**text**` for bold. See [Interaction settings](../editor-configuration/interaction-settings).

## See also

* [Font and color](./font-and-color)
* [Clear formatting](./clear-format)
* [Keyboard shortcuts](../keyboard-shortcuts)
