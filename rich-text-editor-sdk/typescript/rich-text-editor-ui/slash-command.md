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

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-enable-slash-commands/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-enable-slash-commands/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-enable-slash-commands" %}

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

Set [`slashCommandSettings.items`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/slashcommandsettings#items) to choose which items appear and in what order.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-configure-slash-command-items/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-configure-slash-command-items/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-configure-slash-command-items" %}

## Add custom slash command items

Add an object with `text`, `command`, `iconCss`, `type` and an optional `description`. Handle it in the [`itemSelect`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/slashcommandsettings#itemselect) event.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-add-custom-slash-command-items/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-add-custom-slash-command-items/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-add-custom-slash-command-items" %}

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

[`popupWidth`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/slashcommandsettings#popupwidth) (default `'300px'`) and [`popupHeight`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/slashcommandsettings#popupheight) (default `'320px'`) accept pixels, numbers or percentages.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-set-slash-command-popup-size/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-set-slash-command-popup-size/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/slash-command-set-slash-command-popup-size" %}

## See also

* [Extensions](./extensions)
* [Emoji picker](./smart-editing/emoji-picker)
* [Mentions](./smart-editing/mentions)
