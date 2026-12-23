---
layout: post
title: Getting Started with ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to get started with the ASP.NET MVC Modern Rich Text Editor and explore setup, configuration, and core feature examples.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Getting Started with ASP.NET MVC Modern Rich Text Editor

This section explains how to include the ASP.NET MVC Modern Rich Text Editor control in an ASP.NET MVC application using [Visual Studio](https://visualstudio.microsoft.com/vs/).

N> This guide applies to version `36.1.1` and later of `Syncfusion.AspNetMvc.RichTextEditorUI`. Earlier versions do not support the [`Extensions`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Extensions) property used in this guide.

## Create an ASP.NET MVC Web App with HTML Helper

Create an **ASP.NET MVC Web App** using Visual Studio via [Microsoft Templates](https://learn.microsoft.com/en-us/aspnet/mvc/overview/getting-started/introduction/getting-started#create-your-first-app) or the [Syncfusion<sup style="font-size:70%">&reg;</sup> ASP.NET MVC Extension](https://ej2.syncfusion.com/aspnetmvc/documentation/visual-studio-integration/create-project). For detailed instructions, refer to the [ASP.NET MVC Getting Started](https://ej2.syncfusion.com/aspnetmvc/documentation/getting-started/aspnet-mvc-htmlhelper) documentation.

## Install the required ASP.NET MVC package

To add the ASP.NET MVC Modern Rich Text Editor control to the app, open the NuGet package manager in Visual Studio (*Tools → NuGet Package Manager → Manage NuGet Packages for Solution*), then search for and install the `Syncfusion.AspNetMvc.RichTextEditorUI` package. All Syncfusion<sup style="font-size:70%">&reg;</sup> ASP.NET MVC packages are available in [nuget.org](https://www.nuget.org/packages?q=syncfusion.EJ2). See the [NuGet packages](https://ej2.syncfusion.com/aspnetmvc/documentation/nuget-packages) topic for details.

Alternatively, install the same package using the Package Manager Console with the following command.

{% tabs %}
{% highlight C# tabtitle="Package Manager Console" %}

Install-Package Syncfusion.AspNetMvc.RichTextEditorUI -Version {{ site.releaseversion }}

{% endhighlight %}
{% endtabs %}

## Add the namespace

After the package is installed, open the **~/Views/Web.config** file and import the `Syncfusion.EJ2` namespace.

{% tabs %}
{% highlight xml tabtitle="Web.config" %}

<namespaces>
    <add namespace="Syncfusion.EJ2"/>
</namespaces>

{% endhighlight %}
{% endtabs %}

## Add stylesheet and script resources

The theme stylesheet and script can be referenced from the [CDN](https://ej2.syncfusion.com/aspnetmvc/documentation/appearance/theme#cdn-reference). Include the [stylesheet](https://ej2.syncfusion.com/aspnetmvc/documentation/appearance/theme) and [script references](https://ej2.syncfusion.com/aspnetmvc/documentation/common/adding-script-references) inside the `<head>` of **~/Views/Shared/_Layout.cshtml**.

{% tabs %}
{% highlight cshtml tabtitle="_Layout.cshtml" %}

<head>
    ...
    <!-- Syncfusion ASP.NET MVC controls styles -->
    <link rel="stylesheet" href="https://cdn.syncfusion.com/ej2/{{ site.ej2version }}/fluent2.css" />
    <!-- Syncfusion ASP.NET MVC controls scripts -->
    <script src="https://cdn.syncfusion.com/ej2/{{ site.ej2version }}/dist/ej2.min.js"></script>
</head>

{% endhighlight %}
{% endtabs %}

## Register the script manager

Open the **~/Views/Shared/_Layout.cshtml** file and register the script manager `EJS().ScriptManager()` at the end of the `<body>` element as follows.

{% tabs %}
{% highlight cshtml tabtitle="_Layout.cshtml" %}

<body>
    ...
    <!-- ASP.NET MVC Script Manager -->
    @Html.EJS().ScriptManager()
</body>

{% endhighlight %}
{% endtabs %}

## Add the ASP.NET MVC Modern Rich Text Editor control

Add the ASP.NET MVC Modern Rich Text Editor control in the **~/Views/Home/Index.cshtml** file.

{% tabs %}
{% highlight cshtml tabtitle="Index.cshtml" %}

@Html.EJS().RichTextEditorUI("editor").Render()

{% endhighlight %}
{% endtabs %}

N> Replace the existing content in the `Index.cshtml` file with the above code snippet. Ensure that the Modern Rich Text Editor control is assigned a valid ID (for example, `"editor"`), as the control will not render without it.

The editor is created with no options, so it loads `EditorExtension.Basic`, the default set of features, and shows the default toolbar. To add features such as tables, images or comments, see [Extensions](./extensions).

## Run the application

Press <kbd>Ctrl</kbd>+<kbd>F5</kbd> (Windows) or <kbd>⌘</kbd>+<kbd>F5</kbd> (macOS) to launch the application. The Syncfusion<sup style="font-size:70%">&reg;</sup> ASP.NET MVC Modern Rich Text Editor control is displayed in your default web browser.

## Troubleshoot getting started

| Problem | Cause | Solution |
| --- | --- | --- |
| The editor appears without styles | The theme stylesheet is not referenced in **_Layout.cshtml** | Add the theme `<link>` from [Add stylesheet and script resources](#add-stylesheet-and-script-resources) to the `<head>` |
| `Html.EJS()` is not recognized in the view | The `Syncfusion.EJ2` namespace is not added | Add `<add namespace="Syncfusion.EJ2"/>` to **~/Views/Web.config** |
| The editor does not render | The script reference or the script manager is missing, or no ID is passed to `RichTextEditorUI()` | Add the script to the `<head>`, `@Html.EJS().ScriptManager()` at the end of the `<body>` and an ID to `RichTextEditorUI("editor")` |

## See also

* [Basic setup](./editor-configuration/basic-setup)
* [Extensions](./extensions)
* [Toolbar](./toolbar/toolbar)
* [Editor value](./editor-value)
* [Appearance](./appearance)
