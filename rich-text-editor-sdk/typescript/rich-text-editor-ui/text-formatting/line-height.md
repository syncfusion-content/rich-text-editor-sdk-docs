---
layout: post
title: Line Height in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to set and customize the line height of paragraphs in the TypeScript Modern Rich Text Editor, including custom line height values.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Line Height in TypeScript Modern Rich Text Editor

The `LineHeight` toolbar item sets the spacing between lines in the selected paragraphs. Load `lineHeightExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Set the line height of paragraphs

```typescript
import { RichTextEditorUI, basicExtension, lineHeightExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, lineHeightExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'LineHeight'] }
});
editor.appendTo('#editor');
```

The default list contains Default, 1, 1.15, 1.5, 2, 2.5 and 3. A number is a multiplier of the font size, as in CSS. `Default` removes the line height so the paragraph uses the editor's style.

## Customize line height items

```typescript
import { RichTextEditorUI, basicExtension, lineHeightExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, lineHeightExtension],
    lineHeight: {
        items: [
            { text: 'Default', value: 'Default' },
            { text: 'Single', value: '1' },
            { text: 'Relaxed', value: '1.6' },
            { text: 'Double', value: '2' }
        ]
    },
    toolbarSettings: { items: ['LineHeight'] }
});
editor.appendTo('#editor');
```

## Allow custom line height values

Content loaded or pasted into the editor can use line heights that are not in the list. With `supportAllValues` set to `true`, the dropdown shows such a value as a custom entry, so the user can see and keep it.

```typescript
import { RichTextEditorUI, basicExtension, lineHeightExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, lineHeightExtension],
    lineHeight: { supportAllValues: true },
    toolbarSettings: { items: ['LineHeight'] }
});
editor.appendTo('#editor');
```

## Set the line height programmatically

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().lineHeight().lineHeight('1.5').apply();
```

## See also

* [Font and color](./font-and-color)
* [Block formats](../block-formatting/text-formats)
