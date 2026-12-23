---
layout: post
title: Slash Commands in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to insert blocks and media by typing / in the ASP.NET MVC Modern Rich Text Editor and how to configure built-in and custom slash command items.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Slash Commands in ASP.NET MVC Modern Rich Text Editor

Typing `/` in the editor opens a popup of commands for headings, lists, callouts, tables, images and more. The user filters the list by typing and picks a command with the mouse or the keyboard.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Enable slash commands

Load `EditorExtension.SlashCommand`, which is also part of `EditorExtension.Standard`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/slash-command-enable-slash-commands/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/slash-command-enable-slash-commands/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Available slash command items

| Item | Inserts | Extension |
| --- | --- | --- |
| `Paragraph`, `Heading 1`–`Heading 4` | Paragraph or heading | Basic preset |
| `Blockquote` | Blockquote | Basic preset |
| `NumberedList`, `BulletList` | List | Basic preset |
| `Link` | Link dialog | Basic preset |
| `Checklist` | Checklist | `EditorExtension.Checklist` |
| `Info`, `Success`, `Warning`, `Error`, `Note` | Callout | `EditorExtension.Callout` |
| `Collapsible Paragraph`, `Collapsible Heading 1`–`4` | Collapsible block | `EditorExtension.Collapsible` |
| `Table` | Insert table dialog | `EditorExtension.Table` |
| `Image` | Insert image dialog | `EditorExtension.Image` |
| `Emoji` | Emoji picker | `EditorExtension.Emoji` |

An item appears only when its extension is loaded.

## Configure slash command items

Set `SlashCommandSettings.Items` to choose which items appear and in what order.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/slash-command-configure-slash-command-items/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/slash-command-configure-slash-command-items/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Add custom slash command items

Add an object with `text`, `command`, `iconCss`, `type` and an optional `description`. Handle it in the [`ItemSelect`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUISlashCommandSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUISlashCommandSettings_ItemSelect) event.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/slash-command-add-custom-slash-command-items/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/slash-command-add-custom-slash-command-items/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Handle slash command selection

[`SlashCommandSettings.ItemSelect`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUISlashCommandSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUISlashCommandSettings_ItemSelect) fires when the user picks an item. Set `args.cancel` to `true` to stop a built-in item from running.

| Argument | Description |
| --- | --- |
| `itemData` | The selected item: `text`, `command`, `iconCss`, `type`, `description` |
| `item` | The list element of the item |
| `isInteracted` | `true` when the user selected the item |
| `originalEvent` | The mouse, keyboard or touch event |
| `cancel` | Set to `true` to stop the default action |

## Set the slash command popup size

[`PopupWidth`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUISlashCommandSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUISlashCommandSettings_PopupWidth) (default `'300px'`) and [`PopupHeight`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUISlashCommandSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUISlashCommandSettings_PopupHeight) (default `'320px'`) accept pixels, numbers or percentages.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/slash-command-set-slash-command-popup-size/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/slash-command-set-slash-command-popup-size/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Extensions](./extensions)
* [Emoji picker](./smart-editing/emoji-picker)
* [Mentions](./smart-editing/mentions)
