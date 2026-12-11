---
layout: post
title: Collapsible Headings and Paragraphs in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to insert collapsible headings and paragraphs that expand and collapse their content in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Collapsible Headings and Paragraphs in ASP.NET Core Modern Rich Text Editor

A collapsible block has a heading or paragraph that acts as a toggle, and a body that the reader can expand or collapse. Use it for FAQs, long sections or optional details. Load `EditorExtension.Collapsible`, which is also part of `EditorExtension.Standard`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert a collapsible block

The `Collapsible` toolbar item opens a dropdown with Paragraph and Heading 1 to Heading 4. The option you choose sets the style of the toggle line.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/collapsible-blocks-insert-collapsible-block/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/collapsible-blocks-insert-collapsible-block/controller.cs %}
{% endhighlight %}
{% endtabs %}

The toolbar icon shows the type of the collapsible block that contains the cursor.

## Insert collapsible blocks with slash commands

When `EditorExtension.SlashCommand` is loaded, type `/` and choose **Collapsible Paragraph** or **Collapsible Heading 1** to **Collapsible Heading 4**.

## Expand and collapse content

Click the toggle arrow next to the heading or paragraph to show or hide the body. A newly inserted collapsible block starts collapsed.

## Insert a collapsible block programmatically

Use the `collapsible()` command to insert a collapsible block from code. Set `triggerType()` to `'heading'` or `'paragraph'`, and `level()` for a heading.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().collapsible().triggerType('heading').level(2).apply();
editor.commands().collapsible().triggerType('paragraph').apply();
```

## See also

* [Block formats](./text-formats)
* [Slash commands](../slash-command)
