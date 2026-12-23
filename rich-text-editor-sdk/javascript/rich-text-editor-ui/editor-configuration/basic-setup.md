---
layout: post
title: Configuring the JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to set the size of the JavaScript Modern Rich Text Editor, enable or disable it, make it read-only and add CSS classes and HTML attributes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Configuring the JavaScript Modern Rich Text Editor

This page covers the setup the samples in this guide rely on, and the properties that control the editor's size, state and host element.

## Prerequisites

Every sample in this guide assumes the following setup. To create a new project with these steps, see [Getting started](../getting-started).

1. Install the editor package. It installs the other Syncfusion packages the editor uses.

    ```bash
    npm install @syncfusion/ej2-richtexteditor-ui
    ```

2. Install a theme and import the editor stylesheet. See [Apply a built-in theme](../appearance#apply-a-built-in-theme).

3. Add a host element to the page. The samples render the editor into it with `editor.appendTo('#editor')`.

    ```html
    <div id="editor"></div>
    ```

## Set the editor width and height

Use [`width`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#width) and [`height`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#height) to size the editor. Both accept pixels, percentages or any CSS unit. A number is treated as pixels. By default the editor fills the width of its container (`'100%'`) and grows with its content (`height: 'auto'`).

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-set-editor-width-height/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-set-editor-width-height/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-set-editor-width-height" %}

## Enable or disable the editor

Set `enabled` to `false` to disable the editor. A disabled editor ignores input, and all toolbar items are disabled.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-enable-disable-editor/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-enable-disable-editor/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-enable-disable-editor" %}

## Make the editor read-only

Set [`readOnly`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#readonly) to `true` to let users read and select content without changing it. Toolbar items that change content are disabled.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-make-editor-read-only/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-make-editor-read-only/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-make-editor-read-only" %}

Some tools still work in read-only mode because they do not change content: for example, the source code view opens in read-only mode, and find and replace can search but not replace.

## Add custom CSS classes

Use [`cssClass`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#cssclass) to add one or more space-separated CSS classes to the editor's root element, and style the editor through them.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-add-custom-css-classes/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-add-custom-css-classes/index.html %}
{% endhighlight %}
{% highlight css tabtitle="index.css" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-add-custom-css-classes/index.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-add-custom-css-classes" %}

## Add HTML attributes to the editor

Use [`htmlAttributes`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#htmlattributes) to set attributes on the editor's root element, such as `title`, `aria-label` or `name`.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-add-html-attributes-editor/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-add-html-attributes-editor/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/basic-setup-add-html-attributes-editor" %}

## See also

* [Editor value](../editor-value)
* [Interaction settings](./interaction-settings)
