---
layout: post
title: Basic Setup in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to set the size of the ASP.NET Core Modern Rich Text Editor, enable or disable it, make it read-only and add CSS classes and HTML attributes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Basic Setup in ASP.NET Core Modern Rich Text Editor

This page covers the setup the samples in this guide rely on, and the properties that control the editor's size, state and host element.

## Prerequisites

Every sample in this guide assumes the following setup. To create a new project with these steps, see [Getting started](../getting-started).

1. Install the editor package. It installs the other Syncfusion packages the editor uses.

    ```bash
    dotnet add package Syncfusion.AspNetCore.RichTextEditorUI
    ```

2. Install a theme and reference the theme stylesheet and the editor script. See [Apply a built-in theme](../appearance#apply-a-built-in-theme).

3. Register the Tag Helpers in **~/Pages/_ViewImports.cshtml** and the script manager `<ejs-scripts>` in **~/Pages/Shared/_Layout.cshtml**. See [Getting started](../getting-started).

4. Add the component to the page. The samples render the editor with the `<ejs-richtexteditorui>` Tag Helper.

    ```cshtml
    <ejs-richtexteditorui id="editor"></ejs-richtexteditorui>
    ```

## Set the editor width and height

Use [Width](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Width) and [Height](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Height) to size the editor. Both accept pixels, percentages or any CSS unit. A number is treated as pixels. By default the editor fills the width of its container (`'100%'`) and grows with its content (`height: 'auto'`).

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/basic-setup-set-editor-width-height/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/basic-setup-set-editor-width-height/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Enable or disable the editor

Set [Enabled](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Enabled) to `false` to disable the editor. A disabled editor ignores input, and all toolbar items are disabled.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/basic-setup-enable-disable-editor/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/basic-setup-enable-disable-editor/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Make the editor read-only

Set [ReadOnly](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_ReadOnly) to `true` to let users read and select content without changing it. Toolbar items that change content are disabled.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/basic-setup-make-editor-read-only/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/basic-setup-make-editor-read-only/controller.cs %}
{% endhighlight %}
{% endtabs %}

Some tools still work in read-only mode because they do not change content: for example, the source code view opens in read-only mode, and find and replace can search but not replace.

## Add custom CSS classes

Use [CssClass](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_CssClass) to add one or more space-separated CSS classes to the editor's root element, and style the editor through them.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/basic-setup-add-custom-css-classes/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/basic-setup-add-custom-css-classes/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Add HTML attributes to the editor

Use [HtmlAttributes](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_HtmlAttributes) to set attributes on the editor's root element, such as `title`, `aria-label` or `name`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/basic-setup-add-html-attributes-editor/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/basic-setup-add-html-attributes-editor/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Editor value](../editor-value)
* [Interaction settings](./interaction-settings)
