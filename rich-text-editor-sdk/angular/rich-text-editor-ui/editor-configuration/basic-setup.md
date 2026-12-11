---
layout: post
title: Basic Setup in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to set the size of the Angular Modern Rich Text Editor, enable or disable it, make it read-only and add CSS classes and HTML attributes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Basic Setup in Angular Modern Rich Text Editor

This page covers the setup the samples in this guide rely on, and the properties that control the editor's size, state and host element.

## Prerequisites

Every sample in this guide assumes the following setup. To create a new project with these steps, see [Getting started](../getting-started).

1. Install the editor package. It installs the other Syncfusion packages the editor uses.

    ```bash
    npm install @syncfusion/ej2-angular-richtexteditor-ui
    ```

2. Install a theme and import the editor stylesheet. See [Apply a built-in theme](../appearance#apply-a-built-in-theme).

3. Add the component to your application. The samples render the editor with the `<ejs-richtexteditor-ui>` tag.

    ```html
    <ejs-richtexteditor-ui></ejs-richtexteditor-ui>
    ```

## Set the editor width and height

Use `width` and `height` to size the editor. Both accept pixels, percentages or any CSS unit. A number is treated as pixels. By default the editor fills the width of its container (`'100%'`) and grows with its content (`height: 'auto'`).

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-set-editor-width-height/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-set-editor-width-height/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-set-editor-width-height" %}

## Enable or disable the editor

Set `enabled` to `false` to disable the editor. A disabled editor ignores input, and all toolbar items are disabled.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-enable-disable-editor/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-enable-disable-editor/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-enable-disable-editor" %}

## Make the editor read-only

Set `readOnly` to `true` to let users read and select content without changing it. Toolbar items that change content are disabled.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-make-editor-read-only/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-make-editor-read-only/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-make-editor-read-only" %}

Some tools still work in read-only mode because they do not change content: for example, the source code view opens in read-only mode, and find and replace can search but not replace.

## Add custom CSS classes

Use `cssClass` to add one or more space-separated CSS classes to the editor's root element, and style the editor through them.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-add-custom-css-classes/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-add-custom-css-classes/src/main.ts %}
{% endhighlight %}

{% highlight css tabtitle="styles.css" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-add-custom-css-classes/src/styles.css %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-add-custom-css-classes" %}

## Add HTML attributes to the editor

Use `htmlAttributes` to set attributes on the editor's root element, such as `title`, `aria-label` or `name`.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-add-html-attributes-editor/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-add-html-attributes-editor/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/basic-setup-add-html-attributes-editor" %}

## See also

* [Editor value](../editor-value)
* [Interaction settings](./interaction-settings)
