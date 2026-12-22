---
layout: post
title: Line Height in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to set and customize the line height of paragraphs in the ASP.NET Core Modern Rich Text Editor, including custom line height values.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Line Height in ASP.NET Core Modern Rich Text Editor

The [LineHeight](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_LineHeight) toolbar item sets the spacing between lines in the selected paragraphs. Load `EditorExtension.LineHeight`, which is also part of `EditorExtension.Standard`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Set the line height of paragraphs

Load `EditorExtension.LineHeight` and add the `LineHeight` toolbar item. Place the cursor in a paragraph, or select several, and choose a value from the dropdown.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/line-height-set-line-height-paragraphs/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/line-height-set-line-height-paragraphs/controller.cs %}
{% endhighlight %}
{% endtabs %}

The default list contains Default, 1, 1.15, 1.5, 2, 2.5 and 3. A number is a multiplier of the font size, as in CSS. `Default` removes the line height so the paragraph uses the editor's style.

## Customize line height items

Use the `LineHeight` property to replace the values in the dropdown. The following sample offers named values such as **Single**, **Relaxed** and **Double**.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/line-height-customize-line-height-items/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/line-height-customize-line-height-items/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Allow custom line height values

Content loaded or pasted into the editor can use line heights that are not in the list. With `SupportAllValues` set to `true`, the dropdown shows such a value as a custom entry, so the user can see and keep it.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/line-height-allow-custom-line-height-values/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/line-height-allow-custom-line-height-values/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Set the line height programmatically

Use the `lineHeight()` command to set the line height of the paragraphs in the selection from code.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().lineHeight().lineHeight('1.5').apply();
```

## See also

* [Font and color](./font-and-color)
* [Block formats](../block-formatting/text-formats)
