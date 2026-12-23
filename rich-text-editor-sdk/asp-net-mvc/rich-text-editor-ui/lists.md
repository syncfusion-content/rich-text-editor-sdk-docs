---
layout: post
title: Lists in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to create numbered lists, bulleted lists, checklists and nested lists, and customize list styles in the ASP.NET MVC Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Lists in ASP.NET MVC Modern Rich Text Editor

The Modern Rich Text Editor supports numbered lists, bulleted lists and checklists. Numbered and bulleted lists are part of the basic preset; checklists need `EditorExtension.Checklist`, which is part of `EditorExtension.Standard`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

| Toolbar item | Description |
| --- | --- |
| `NumberedList` | Turns the selection into a numbered list |
| `BulletList` | Turns the selection into a bulleted list |
| `NumberFormatList` | Numbered list with a dropdown of number styles |
| `BulletFormatList` | Bulleted list with a dropdown of bullet styles |
| `Checklist` | Turns the selection into a checklist |

## Create a numbered list

Add the `NumberFormatList` and `BulletFormatList` toolbar items to let users turn paragraphs into numbered or bulleted lists. Select one or more paragraphs and click an item to create the list.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/lists-create-numbered-list/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/lists-create-numbered-list/controller.cs %}
{% endhighlight %}
{% endtabs %}

Keyboard shortcut: Ctrl + Shift + O (Cmd + Shift + O on macOS). With [auto-format](./editor-configuration/interaction-settings#turn-auto-format-on-or-off) on, typing `1. ` at the start of a paragraph starts a numbered list.

### Change the number format style

The `NumberFormatList` dropdown offers Number, Lower Greek, Lower Roman, Upper Alpha, Lower Alpha and Upper Roman.

## Create a bulleted list

Keyboard shortcut: Ctrl + Alt + O (Cmd + Option + O on macOS). With auto-format on, typing `- ` or `* ` at the start of a paragraph starts a bulleted list.

### Change the bullet style

The `BulletFormatList` dropdown offers Disc, Circle and Square.

## Customize list style items

Use [`ListSettings.NumberFormatListItems`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIListSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIListSettings_NumberFormatListItems) and [`ListSettings.BulletFormatListItems`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIListSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIListSettings_BulletFormatListItems) to choose the styles in each dropdown. Each item has an `id`, the `text` shown, the `command` (`'setListStyle'`) and the CSS `listType`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/lists-customize-list-style-items/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/lists-customize-list-style-items/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Insert a checklist

A checklist shows a checkbox before each item. Users click a checkbox to mark the item done; pressing Enter adds a new unchecked item.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/lists-insert-checklist/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/lists-insert-checklist/controller.cs %}
{% endhighlight %}
{% endtabs %}

### Change the checklist marker style

[`ListSettings.ChecklistType`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIListSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIListSettings_ChecklistType) sets the checkbox shape: `'Square'` (default) or `'Circle'`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/lists-change-checklist-marker-style/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/lists-change-checklist-marker-style/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Create nested lists

Press Tab at the start of a list item to nest it under the item above, and Shift + Tab to move it back out.

## Create lists programmatically

Use the list commands to create and change lists from code. Each command applies to the paragraphs in the selection.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().numberedList().apply();
editor.commands().bulletList().apply();
editor.commands().setListStyle().listType('lower-roman').apply();
editor.commands().toggleTaskList().apply();
```

## See also

* [Block formats](./block-formatting/text-formats)
* [Interaction settings](./editor-configuration/interaction-settings)
* [Keyboard shortcuts](./keyboard-shortcuts)
