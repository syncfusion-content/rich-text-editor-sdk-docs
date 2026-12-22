---
layout: post
title: Appearance in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to apply built-in themes, customize themes with Theme Studio and style the ASP.NET Core Modern Rich Text Editor with CSS.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Appearance in ASP.NET Core Modern Rich Text Editor

This page covers how to style the editor with a built-in theme, a custom theme or your own CSS.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Apply a built-in theme

The Modern Rich Text Editor ships with the Syncfusion themes, such as Tailwind 3, Fluent 2, Material 3 and Bootstrap 5.3. Install the themes package and reference the theme stylesheet in the `<head>` of **~/Pages/Shared/_Layout.cshtml**, followed by the editor script. The stylesheet includes the styles of the controls the editor uses.

```bash
dotnet add package Syncfusion.AspNetCore.Themes
```

```cshtml
<link rel="stylesheet" href="_content/Syncfusion.AspNetCore.Themes/styles/tailwind3.css" />
<script src="_content/Syncfusion.AspNetCore.RichTextEditorUI/scripts/sf-richtexteditor-ui.min.js"></script>
```

For the full list of themes, see [Themes](https://ej2.syncfusion.com/aspnetcore/documentation/appearance/theme).

N> Some popups, such as the emoji picker, are placed on the page body. Reference the theme in your layout page so they are styled too.

## Customize a theme with Theme Studio

Use [Theme Studio](https://ej2.syncfusion.com/themestudio/) to change theme colors and download a custom theme that includes the Modern Rich Text Editor.

## Customize styles with CSS

Add your own classes with [CssClass](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_CssClass) and style the editor through them.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/appearance-customize-styles-css/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/appearance-customize-styles-css/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Use the editor with Tailwind CSS

Tailwind's base styles (Preflight) reset list markers, headings, and other elements that the editor content relies on. If lists or headings appear without their expected styles in the editor, exclude the editor content from Preflight or restore those styles inside the editor.

## See also

* [Basic setup](./editor-configuration/basic-setup)
* [Globalization](./globalization)
