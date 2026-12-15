---
layout: post
title: Slash Commands in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to insert blocks and media by typing / in the Angular Modern Rich Text Editor and how to configure built-in and custom slash command items.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Slash Commands in Angular Modern Rich Text Editor

Typing `/` in the editor opens a popup of commands for headings, lists, callouts, tables, images and more. The user filters the list by typing and picks a command with the mouse or the keyboard.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Enable slash commands

Load `slashCommandExtension`, which is also part of `standardExtension`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-enable-slash-commands/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-enable-slash-commands/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-enable-slash-commands" %}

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

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-configure-slash-command-items/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-configure-slash-command-items/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-configure-slash-command-items" %}

## Add custom slash command items

Add an object with `text`, `command`, `iconCss`, `type` and an optional `description`. Handle it in the `itemSelect` event.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-add-custom-slash-command-items/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-add-custom-slash-command-items/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-add-custom-slash-command-items" %}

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

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-set-slash-command-popup-size/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-set-slash-command-popup-size/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/slash-command-set-slash-command-popup-size" %}

## See also

* [Extensions](./extensions)
* [Emoji picker](./smart-editing/emoji-picker)
* [Mentions](./smart-editing/mentions)
