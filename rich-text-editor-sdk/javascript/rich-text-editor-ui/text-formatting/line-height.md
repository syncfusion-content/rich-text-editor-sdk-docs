---
layout: post
title: Line Height in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to set and customize the line height of paragraphs in the JavaScript Modern Rich Text Editor, including custom line height values.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Line Height in JavaScript Modern Rich Text Editor

The `LineHeight` toolbar item sets the spacing between lines in the selected paragraphs. Load `lineHeightExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Set the line height of paragraphs

Load `lineHeightExtension` and add the `LineHeight` toolbar item. Place the cursor in a paragraph, or select several, and choose a value from the dropdown.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/line-height-set-line-height-paragraphs/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/line-height-set-line-height-paragraphs/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/line-height-set-line-height-paragraphs" %}

The default list contains Default, 1, 1.15, 1.5, 2, 2.5 and 3. A number is a multiplier of the font size, as in CSS. `Default` removes the line height so the paragraph uses the editor's style.

## Customize line height items

Use the [`lineHeight`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#lineheight) property to replace the values in the dropdown. The following sample offers named values such as **Single**, **Relaxed** and **Double**.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/line-height-customize-line-height-items/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/line-height-customize-line-height-items/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/line-height-customize-line-height-items" %}

## Allow custom line height values

Content loaded or pasted into the editor can use line heights that are not in the list. With `supportAllValues` set to `true`, the dropdown shows such a value as a custom entry, so the user can see and keep it.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/line-height-allow-custom-line-height-values/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/line-height-allow-custom-line-height-values/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/line-height-allow-custom-line-height-values" %}

## Set the line height programmatically

Use the `lineHeight()` command to set the line height of the paragraphs in the selection from code.

```javascript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().lineHeight().lineHeight('1.5').apply();
```

## See also

* [Font and color](./font-and-color)
* [Block formats](../block-formatting/text-formats)
