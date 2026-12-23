---
layout: post
title: Block Formats in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to apply headings, paragraph formats, text alignment, indentation and horizontal lines in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Block Formats in ASP.NET Core Modern Rich Text Editor

Block formats apply to whole paragraphs. This page covers headings, alignment, indentation and horizontal lines.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Apply heading and paragraph formats

The `Formats` dropdown turns the current block into a paragraph or a heading (Heading 1 to Heading 4). It is part of the basic preset. You can also add the single items `Paragraph`, `Heading 1`, `Heading 2`, `Heading 3` and `Heading 4` to the toolbar.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/text-formats-apply-heading-paragraph-formats/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/text-formats-apply-heading-paragraph-formats/controller.cs %}
{% endhighlight %}
{% endtabs %}

With [auto-format](../editor-configuration/interaction-settings#turn-auto-format-on-or-off) on, typing `# `, `## `, `### ` or `#### ` at the start of a paragraph creates a heading.

## Customize the Formats dropdown

Use the [Format](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Format) property to set the dropdown items and width. Each item has an `id`, the `text` shown and the `command` it runs.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/text-formats-customize-formats-dropdown/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/text-formats-customize-formats-dropdown/controller.cs %}
{% endhighlight %}
{% endtabs %}

To apply a format from code:

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().heading2().apply();
editor.commands().paragraph().apply();
```

## Align text

Load `EditorExtension.Alignment`, which is also part of `EditorExtension.Standard`. Add the `Alignment` dropdown or the single items `AlignLeft`, `AlignCenter`, `AlignRight` and `AlignJustify`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/text-formats-align-text/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/text-formats-align-text/controller.cs %}
{% endhighlight %}
{% endtabs %}

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().setTextAlign().align('center').apply();
```

## Increase and decrease indentation

Load `EditorExtension.IndentOutdent`, which is also part of `EditorExtension.Standard`, and add the `Indent` and `Outdent` items. In lists, press Tab to increase the indentation of the current item and Shift + Tab to decrease it.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/text-formats-increase-decrease-indentation/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/text-formats-increase-decrease-indentation/controller.cs %}
{% endhighlight %}
{% endtabs %}

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().indent().apply();
editor.commands().outdent().apply();
```

## Insert a horizontal line

The `HorizontalLine` item inserts a divider line. It is part of the basic preset.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().horizontalRule().apply();
```

## See also

* [Blockquote](./blockquote)
* [Callout blocks](./callout)
* [Lists](../lists)
* [Line height](../text-formatting/line-height)
