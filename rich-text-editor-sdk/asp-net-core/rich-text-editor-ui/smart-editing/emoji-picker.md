---
layout: post
title: Emoji Picker in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to insert emoji and special characters from the toolbar, slash commands or by typing a colon in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Emoji Picker in ASP.NET Core Modern Rich Text Editor

The emoji picker inserts emoji and special characters into the content. Load `EditorExtension.Emoji`, which is also part of `EditorExtension.Standard`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert emoji from the toolbar

Add the `EmojiPicker` toolbar item. The picker groups emoji by category and has a search box that matches names and keywords. A Special characters group lists symbols such as ©, ™ and →.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/emoji-picker-insert-emoji-toolbar/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/emoji-picker-insert-emoji-toolbar/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Insert emoji by typing a colon

Type `:` at the start of a line or after a space, followed by part of a name, for example `:smile`. A popup shows the matching emoji. Use the arrow keys to choose one and Enter to insert it.

## Insert emoji with slash commands

When `EditorExtension.SlashCommand` is also loaded, include `'Emoji'` in `SlashCommandSettings.Items` to open the picker from the slash command popup.

## Customize the emoji picker

| Property | Default | Description |
| --- | --- | --- |
| `Items` | `[]` (built-in emoji set) | Replaces the built-in emoji with your own list |
| `EnableSearch` | `true` | Shows the search box in the picker |
| `ShowRecent` | `true` | Shows a Recent group with the emoji the user inserted |
| `PopupWidth` | `'380px'` | Width of the picker |
| `PopupHeight` | `'400px'` | Height of the picker |

Each custom item has a `value` (the character inserted), a `name`, optional `keywords` used by search, and a `groupBy` category. Special characters are always added after your items.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/emoji-picker-customize-emoji-picker/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/emoji-picker-customize-emoji-picker/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Handle emoji selection

`EmojiSettings.ItemSelect` fires before an emoji is inserted. Set `args.cancel` to `true` to stop the insertion; `args.item` is the selected item.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/emoji-picker-handle-emoji-selection/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/emoji-picker-handle-emoji-selection/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Mentions](./mentions)
* [Slash commands](../slash-command)
