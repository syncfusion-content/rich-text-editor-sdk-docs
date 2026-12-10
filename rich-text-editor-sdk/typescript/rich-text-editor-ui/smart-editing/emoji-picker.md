---
layout: post
title: Emoji Picker in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to insert emoji and special characters from the toolbar, slash commands or by typing a colon in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Emoji Picker in TypeScript Modern Rich Text Editor

The emoji picker inserts emoji and special characters into the content. Load `emojiExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert emoji from the toolbar

Add the `EmojiPicker` toolbar item. The picker groups emoji by category and has a search box that matches names and keywords. A Special characters group lists symbols such as ©, ™ and →.

```typescript
import { RichTextEditorUI, basicExtension, emojiExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, emojiExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'EmojiPicker'] }
});
editor.appendTo('#editor');
```

## Insert emoji by typing a colon

Type `:` at the start of a line or after a space, followed by part of a name, for example `:smile`. A popup shows the matching emoji. Use the arrow keys to choose one and Enter to insert it.

## Insert emoji with slash commands

When `slashCommandExtension` is also loaded, include `'Emoji'` in `slashCommandSettings.items` to open the picker from the slash command popup.

## Customize the emoji picker

| Property | Default | Description |
| --- | --- | --- |
| `items` | `[]` (built-in emoji set) | Replaces the built-in emoji with your own list |
| `enableSearch` | `true` | Shows the search box in the picker |
| `showRecent` | `true` | Shows a Recent group with the emoji the user inserted |
| `popupWidth` | `'380px'` | Width of the picker |
| `popupHeight` | `'400px'` | Height of the picker |

Each custom item has a `value` (the character inserted), a `name`, optional `keywords` used by search, and a `groupBy` category. Special characters are always added after your items.

```typescript
import { RichTextEditorUI, basicExtension, emojiExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, emojiExtension],
    emojiSettings: {
        items: [
            { value: '👍', name: 'Thumbs up', keywords: ['approve', 'ok'], groupBy: 'Reactions' },
            { value: '❤️', name: 'Heart', keywords: ['love'], groupBy: 'Reactions' },
            { value: '✅', name: 'Done', keywords: ['check', 'complete'], groupBy: 'Status' }
        ],
        showRecent: false,
        popupWidth: '320px'
    },
    toolbarSettings: { items: ['EmojiPicker'] }
});
editor.appendTo('#editor');
```

## Handle emoji selection

`emojiSettings.itemSelect` fires before an emoji is inserted. Set `args.cancel` to `true` to stop the insertion; `args.item` is the selected item.

```typescript
import {
    RichTextEditorUI, basicExtension, emojiExtension, EmojiItemSelectEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, emojiExtension],
    emojiSettings: {
        itemSelect: (args: EmojiItemSelectEventArgs) => {
            if (args.item.value === '👎') {
                args.cancel = true;
            }
        }
    },
    toolbarSettings: { items: ['EmojiPicker'] }
});
editor.appendTo('#editor');
```

## See also

* [Mentions](./mentions)
* [Slash commands](../slash-command)
