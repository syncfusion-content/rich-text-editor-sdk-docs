---
layout: post
title: Collapsible Headings and Paragraphs in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to insert collapsible headings and paragraphs that expand and collapse their content in the JavaScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Collapsible Headings and Paragraphs in JavaScript Modern Rich Text Editor

A collapsible block has a heading or paragraph that acts as a toggle, and a body that the reader can expand or collapse. Use it for FAQs, long sections or optional details. Load `collapsibleExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert a collapsible block

The `Collapsible` toolbar item opens a dropdown with Paragraph and Heading 1 to Heading 4. The option you choose sets the style of the toggle line.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/collapsible-blocks-insert-collapsible-block/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/collapsible-blocks-insert-collapsible-block/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/collapsible-blocks-insert-collapsible-block" %}

The toolbar icon shows the type of the collapsible block that contains the cursor.

## Insert collapsible blocks with slash commands

When `slashCommandExtension` is loaded, type `/` and choose **Collapsible Paragraph** or **Collapsible Heading 1** to **Collapsible Heading 4**.

## Expand and collapse content

Click the toggle arrow next to the heading or paragraph to show or hide the body. A newly inserted collapsible block starts collapsed.

## Insert a collapsible block programmatically

Use the `collapsible()` command to insert a collapsible block from code. Set `triggerType()` to `'heading'` or `'paragraph'`, and `level()` for a heading.

```javascript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().collapsible().triggerType('heading').level(2).apply();
editor.commands().collapsible().triggerType('paragraph').apply();
```

## See also

* [Block formats](./text-formats)
* [Slash commands](../slash-command)
