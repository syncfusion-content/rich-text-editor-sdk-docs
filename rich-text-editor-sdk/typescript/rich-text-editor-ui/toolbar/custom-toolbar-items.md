---
layout: post
title: Custom Toolbar Items in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to add custom buttons to the TypeScript Modern Rich Text Editor toolbar and quick toolbars and handle their clicks with itemClicked.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Custom Toolbar Items in TypeScript Modern Rich Text Editor

You can add your own items to the toolbar next to the built-in ones. A custom item is a toolbar item object with an `actionId` that identifies it.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Add a custom toolbar item

Add an object to `toolbarSettings.items` with an `actionId` and the usual toolbar item fields, such as `tooltipText`, `prefixIcon` or `text`.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: {
        items: ['Bold', 'Italic', '|',
            { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
        ]
    }
});
editor.appendTo('#editor');
```

## Handle custom toolbar item clicks

The `toolbarSettings.itemClicked` event fires when the user clicks any toolbar item. Check the item's `id` to run your action. The editor gives a custom item the `actionId` as its `id` when you don't set one.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: {
        items: ['Bold', 'Italic', '|',
            { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
        ],
        itemClicked: (args) => {
            if (args.item && args.item.id && args.item.id.indexOf('insertSignature') > -1) {
                editor.commands().insertContent().content('<p>Best regards,<br>The Support Team</p>').apply();
            }
        }
    }
});
editor.appendTo('#editor');
```

N> `itemClicked` reports the click; it cannot cancel built-in items. To stop a built-in action, cancel its command in `beforeCommandExecute`.

## Add custom items to quick toolbars

The quick toolbars accept custom items in the same way. Add an object with an `actionId` to `quickToolbarSettings.text`, `image`, `link`, `table`, `video` or `audio`.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    quickToolbarSettings: {
        link: ['Open', 'Edit', 'Remove', '|',
            { actionId: 'shareLink', tooltipText: 'Share link', prefixIcon: 'e-icons e-share' }]
    }
});
editor.appendTo('#editor');
```

## See also

* [Toolbar](./toolbar)
* [Quick toolbar](../quick-toolbar)
* [Methods](../methods)
