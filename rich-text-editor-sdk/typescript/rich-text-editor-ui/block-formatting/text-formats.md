---
layout: post
title: Block Formats in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to apply headings, paragraph formats, text alignment, indentation and horizontal lines in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Block Formats in TypeScript Modern Rich Text Editor

Block formats apply to whole paragraphs. This page covers headings, alignment, indentation and horizontal lines.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Apply heading and paragraph formats

The `Formats` dropdown turns the current block into a paragraph or a heading (Heading 1 to Heading 4). It is part of the basic preset. You can also add the single items `Paragraph`, `Heading 1`, `Heading 2`, `Heading 3` and `Heading 4` to the toolbar.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: { items: ['Formats', '|', 'Heading 1', 'Heading 2', 'Paragraph'] }
});
editor.appendTo('#editor');
```

With [auto-format](../editor-configuration/interaction-settings#turn-auto-format-on-or-off) on, typing `# `, `## `, `### ` or `#### ` at the start of a paragraph creates a heading.

## Customize the Formats dropdown

Use the `format` property to set the dropdown items and width. Each item has an `id`, the `text` shown and the `command` it runs.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    format: {
        width: '140px',
        items: [
            { id: 'Paragraph', text: 'Body text', command: 'paragraph' },
            { id: 'Heading 1', text: 'Title', command: 'heading1' },
            { id: 'Heading 2', text: 'Section', command: 'heading2' }
        ]
    },
    toolbarSettings: { items: ['Formats'] }
});
editor.appendTo('#editor');
```

To apply a format from code:

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().heading2().apply();
editor.commands().paragraph().apply();
```

## Align text

Load `alignmentExtension`, which is also part of `standardExtension`. Add the `Alignment` dropdown or the single items `AlignLeft`, `AlignCenter`, `AlignRight` and `AlignJustify`.

```typescript
import { RichTextEditorUI, basicExtension, alignmentExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, alignmentExtension],
    toolbarSettings: { items: ['Formats', '|', 'Alignment'] }
});
editor.appendTo('#editor');
```

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().setTextAlign().align('center').apply();
```

## Increase and decrease indentation

Load `indentOutdentExtension`, which is also part of `standardExtension`, and add the `Indent` and `Outdent` items. In lists, Tab indents and Shift + Tab outdents the current item.

```typescript
import { RichTextEditorUI, basicExtension, indentOutdentExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, indentOutdentExtension],
    toolbarSettings: { items: ['Indent', 'Outdent'] }
});
editor.appendTo('#editor');
```

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().indent().apply();
editor.commands().outdent().apply();
```

## Insert a horizontal line

The `HorizontalLine` item inserts a divider line. It is part of the basic preset.

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().horizontalRule().apply();
```

## See also

* [Blockquote](./blockquote)
* [Callout blocks](./callout)
* [Lists](../lists)
* [Line height](../text-formatting/line-height)
