---
layout: post
title: Emoji Picker in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to insert emoji and special characters from the toolbar, slash commands or by typing a colon in the JavaScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Emoji Picker in JavaScript Modern Rich Text Editor

The emoji picker inserts emoji and special characters into the content. Load `emojiExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert emoji from the toolbar

Add the `EmojiPicker` toolbar item. The picker groups emoji by category and has a search box that matches names and keywords. A Special characters group lists symbols such as ©, ™ and →.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/emoji-picker-insert-emoji-toolbar/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/emoji-picker-insert-emoji-toolbar/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/emoji-picker-insert-emoji-toolbar" %}

## Insert emoji by typing a colon

Type `:` at the start of a line or after a space, followed by part of a name, for example `:smile`. A popup shows the matching emoji. Use the arrow keys to choose one and Enter to insert it.

## Insert emoji with slash commands

When `slashCommandExtension` is also loaded, include `'Emoji'` in [`slashCommandSettings.items`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/slashcommandsettings#items) to open the picker from the slash command popup.

## Customize the emoji picker

| Property | Default | Description |
| --- | --- | --- |
| `items` | `[]` (built-in emoji set) | Replaces the built-in emoji with your own list |
| `enableSearch` | `true` | Shows the search box in the picker |
| `showRecent` | `true` | Shows a Recent group with the emoji the user inserted |
| `popupWidth` | `'380px'` | Width of the picker |
| `popupHeight` | `'400px'` | Height of the picker |

Each custom item has a `value` (the character inserted), a `name`, optional `keywords` used by search, and a `groupBy` category. Special characters are always added after your items.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/emoji-picker-customize-emoji-picker/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/emoji-picker-customize-emoji-picker/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/emoji-picker-customize-emoji-picker" %}

## Handle emoji selection

`emojiSettings.itemSelect` fires before an emoji is inserted. Set `args.cancel` to `true` to stop the insertion; `args.item` is the selected item.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/emoji-picker-handle-emoji-selection/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/emoji-picker-handle-emoji-selection/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/emoji-picker-handle-emoji-selection" %}

## See also

* [Mentions](./mentions)
* [Slash commands](../slash-command)
