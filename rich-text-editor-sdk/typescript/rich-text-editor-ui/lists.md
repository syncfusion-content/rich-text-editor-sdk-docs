---
layout: post
title: Lists in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to create numbered lists, bulleted lists, checklists and nested lists, and customize list styles in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Lists in TypeScript Modern Rich Text Editor

The Modern Rich Text Editor supports numbered lists, bulleted lists and checklists. Numbered and bulleted lists are part of the basic preset; checklists need `checklistExtension`, which is part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

| Toolbar item | Description |
| --- | --- |
| `NumberedList` | Turns the selection into a numbered list |
| `BulletList` | Turns the selection into a bulleted list |
| `NumberFormatList` | Numbered list with a dropdown of number styles |
| `BulletFormatList` | Bulleted list with a dropdown of bullet styles |
| `Checklist` | Turns the selection into a checklist |

## Create a numbered list

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: { items: ['NumberFormatList', 'BulletFormatList'] }
});
editor.appendTo('#editor');
```

Keyboard shortcut: Ctrl + Shift + O (Cmd + Shift + O on macOS). With [auto-format](./editor-configuration/interaction-settings#turn-auto-format-on-or-off) on, typing `1. ` at the start of a paragraph starts a numbered list.

### Change the number format style

The `NumberFormatList` dropdown offers Number, Lower Greek, Lower Roman, Upper Alpha, Lower Alpha and Upper Roman.

## Create a bulleted list

Keyboard shortcut: Ctrl + Alt + O (Cmd + Option + O on macOS). With auto-format on, typing `- ` or `* ` at the start of a paragraph starts a bulleted list.

### Change the bullet style

The `BulletFormatList` dropdown offers Disc, Circle and Square.

## Customize list style items

Use `listSettings.numberFormatListItems` and `listSettings.bulletFormatListItems` to choose the styles in each dropdown. Each item has an `id`, the `text` shown, the `command` (`'setListStyle'`) and the CSS `listType`.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    listSettings: {
        numberFormatListItems: [
            { id: 'NumberDecimal', text: '1, 2, 3', command: 'setListStyle', listType: 'decimal' },
            { id: 'NumberUpperRoman', text: 'I, II, III', command: 'setListStyle', listType: 'upper-roman' }
        ],
        bulletFormatListItems: [
            { id: 'BulletDisc', text: 'Disc', command: 'setListStyle', listType: 'disc' },
            { id: 'BulletSquare', text: 'Square', command: 'setListStyle', listType: 'square' }
        ]
    },
    toolbarSettings: { items: ['NumberFormatList', 'BulletFormatList'] }
});
editor.appendTo('#editor');
```

## Insert a checklist

A checklist shows a checkbox before each item. Users click a checkbox to mark the item done; pressing Enter adds a new unchecked item.

```typescript
import { RichTextEditorUI, basicExtension, checklistExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, checklistExtension],
    toolbarSettings: { items: ['NumberFormatList', 'BulletFormatList', 'Checklist'] }
});
editor.appendTo('#editor');
```

### Change the checklist marker style

`listSettings.checklistType` sets the checkbox shape: `'Square'` (default) or `'Circle'`.

```typescript
import { RichTextEditorUI, basicExtension, checklistExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, checklistExtension],
    listSettings: { checklistType: 'Circle' },
    toolbarSettings: { items: ['Checklist'] }
});
editor.appendTo('#editor');
```

## Create nested lists

Press Tab at the start of a list item to nest it under the item above, and Shift + Tab to move it back out.

## Create lists programmatically

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().numberedList().apply();
editor.commands().bulletList().apply();
editor.commands().setListStyle().listType('lower-roman').apply();
editor.commands().toggleTaskList().apply();
```

## See also

* [Block formats](./block-formatting/text-formats)
* [Interaction settings](./editor-configuration/interaction-settings)
* [Keyboard shortcuts](./keyboard-shortcuts)
