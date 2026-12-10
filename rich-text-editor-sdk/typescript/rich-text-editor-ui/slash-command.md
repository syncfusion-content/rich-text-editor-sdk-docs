---
layout: post
title: Slash Commands in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to insert blocks and media by typing / in the TypeScript Modern Rich Text Editor and how to configure built-in and custom slash command items.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Slash Commands in TypeScript Modern Rich Text Editor

Typing `/` in the editor opens a popup of commands for headings, lists, callouts, tables, images and more. The user filters the list by typing and picks a command with the mouse or the keyboard.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Enable slash commands

Load `slashCommandExtension`, which is also part of `standardExtension`.

```typescript
import { RichTextEditorUI, basicExtension, slashCommandExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, slashCommandExtension]
});
editor.appendTo('#editor');
```

## Available slash command items

| Item | Inserts | Extension |
| --- | --- | --- |
| `Paragraph`, `Heading 1`–`Heading 4` | Paragraph or heading | Basic preset |
| `Blockquote` | Blockquote | Basic preset |
| `NumberedList`, `BulletList` | List | Basic preset |
| `Link` | Link dialog | Basic preset |
| `Checklist` | Checklist | `checklistExtension` |
| `Info`, `Success`, `Warning`, `Error`, `Note` | Callout | `calloutExtension` |
| `Collapsible Paragraph`, `Collapsible Heading 1`–`4` | Collapsible block | `collapsibleExtension` |
| `Table` | Insert table dialog | `tableExtension` |
| `Image` | Insert image dialog | `imageExtension` |
| `Emoji` | Emoji picker | `emojiExtension` |

An item appears only when its extension is loaded.

## Configure slash command items

Set `slashCommandSettings.items` to choose which items appear and in what order.

```typescript
import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    slashCommandSettings: {
        items: ['Paragraph', 'Heading 1', 'Heading 2', 'BulletList', 'NumberedList', 'Table', 'Image']
    }
});
editor.appendTo('#editor');
```

## Add custom slash command items

Add an object with `text`, `command`, `iconCss`, `type` and an optional `description`. Handle it in the `itemSelect` event.

```typescript
import { RichTextEditorUI, standardExtension, SlashCommandItemSelectArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    slashCommandSettings: {
        items: ['Paragraph', 'Heading 1', 'BulletList',
            { text: 'Signature', command: 'signature', iconCss: 'e-icons e-signature', type: 'Custom', description: 'Insert your signature' }
        ],
        itemSelect: (args: SlashCommandItemSelectArgs) => {
            if (args.itemData.command === 'signature') {
                editor.commands().insertContent().content('<p>Best regards,<br>Alex</p>').apply();
            }
        }
    }
});
editor.appendTo('#editor');
```

## Handle slash command selection

`slashCommandSettings.itemSelect` fires when the user picks an item. Set `args.cancel` to `true` to stop a built-in item from running.

| Argument | Description |
| --- | --- |
| `itemData` | The selected item: `text`, `command`, `iconCss`, `type`, `description` |
| `item` | The list element of the item |
| `isInteracted` | `true` when the user selected the item |
| `originalEvent` | The mouse, keyboard or touch event |
| `cancel` | Set to `true` to stop the default action |

## Set the slash command popup size

`popupWidth` (default `'300px'`) and `popupHeight` (default `'320px'`) accept pixels, numbers or percentages.

```typescript
import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    slashCommandSettings: { popupWidth: '360px', popupHeight: 400 }
});
editor.appendTo('#editor');
```

## See also

* [Extensions](./extensions)
* [Emoji picker](./smart-editing/emoji-picker)
* [Mentions](./smart-editing/mentions)
