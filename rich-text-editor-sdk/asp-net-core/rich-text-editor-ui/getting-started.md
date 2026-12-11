---
layout: post
title: Getting Started with ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to get started with the ASP.NET Core Modern Rich Text Editor and explore setup, configuration, and core feature examples.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Getting Started with ASP.NET Core Modern Rich Text Editor

This section explains how to include the ASP.NET Core Modern Rich Text Editor control in an ASP.NET Core application using [Visual Studio](https://visualstudio.microsoft.com/vs/) or Visual Studio Code.

N> This guide applies to version `36.1.1` and later of `Syncfusion.AspNetCore.RichTextEditorUI`. Earlier versions do not support the `Extensions` property used in this guide.

## Create an ASP.NET Core Web App with Razor Pages

{% tabcontents %}

{% tabcontent Visual Studio %}

Create an **ASP.NET Core Web App** using Visual Studio via [Microsoft Templates](https://learn.microsoft.com/en-us/aspnet/core/tutorials/razor-pages/razor-pages-start?view=aspnetcore-10.0&tabs=visual-studio#create-a-razor-pages-web-app) or the [Syncfusion<sup style="font-size:70%">&reg;</sup> ASP.NET Core Extension](https://ej2.syncfusion.com/aspnetcore/documentation/visual-studio-integration/create-project). For detailed instructions, refer to the [ASP.NET Core Web App Getting Started](https://ej2.syncfusion.com/aspnetcore/documentation/getting-started/razor-pages) documentation.

{% endtabcontent %}

{% tabcontent Visual Studio Code %}

Run the following command to create a new ASP.NET Core Web App.

{% tabs %}
{% highlight C# tabtitle="Terminal" %}

dotnet new webapp -o RazorPagesMovie
code -r RazorPagesMovie

{% endhighlight %}
{% endtabs %}

Alternatively, create an **ASP.NET Core Web App** using Visual Studio Code via [Microsoft Templates](https://learn.microsoft.com/en-us/aspnet/core/tutorials/razor-pages/razor-pages-start?view=aspnetcore-8.0&tabs=visual-studio-code#create-a-razor-pages-web-app), or the [Syncfusion<sup style="font-size:70%">&reg;</sup> ASP.NET Core Extension](https://ej2.syncfusion.com/aspnetcore/documentation/visual-studio-code-integration/create-project), or the [C# Dev Kit](https://marketplace.visualstudio.com/items?itemName=ms-dotnettools.csdevkit) extension.

{% endtabcontent %}

{% endtabcontents %}

## Install the required ASP.NET Core packages

Install the [Syncfusion.AspNetCore.RichTextEditorUI](https://www.nuget.org/packages/Syncfusion.AspNetCore.RichTextEditorUI/) and [Syncfusion.AspNetCore.Themes](https://www.nuget.org/packages/Syncfusion.AspNetCore.Themes/) NuGet packages. All Syncfusion<sup style="font-size:70%">&reg;</sup> ASP.NET Core packages are available in [nuget.org](https://www.nuget.org/packages?q=syncfusion.EJ2). See the [NuGet packages](https://ej2.syncfusion.com/aspnetcore/documentation/nuget-packages) topic for details.

{% tabcontents %}

{% tabcontent Visual Studio %}

1. Go to *Tools → NuGet Package Manager → Manage NuGet Packages for Solution*.
2. Search for the required NuGet packages (`Syncfusion.AspNetCore.RichTextEditorUI` and `Syncfusion.AspNetCore.Themes`) and install them.

Alternatively, install the same packages using the Package Manager Console with the following commands.

{% tabs %}
{% highlight C# tabtitle="Package Manager Console" %}

Install-Package Syncfusion.AspNetCore.RichTextEditorUI -Version {{ site.releaseversion }}
Install-Package Syncfusion.AspNetCore.Themes -Version {{ site.releaseversion }}

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% tabcontent Visual Studio Code %}

Open the terminal and run the following commands.

{% tabs %}
{% highlight C# tabtitle="Terminal" %}

dotnet add package Syncfusion.AspNetCore.RichTextEditorUI --version {{ site.releaseversion }}
dotnet add package Syncfusion.AspNetCore.Themes --version {{ site.releaseversion }}

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% endtabcontents %}

## Add the ASP.NET Core Tag Helpers

After the packages are installed, open the **~/Pages/_ViewImports.cshtml** file and import the `Syncfusion.AspNetCore.Base` and `Syncfusion.AspNetCore.RichTextEditorUI` Tag Helpers.

{% tabs %}
{% highlight cshtml tabtitle="_ViewImports.cshtml" %}

@addTagHelper *, Syncfusion.AspNetCore.Base
@addTagHelper *, Syncfusion.AspNetCore.RichTextEditorUI

{% endhighlight %}
{% endtabs %}

## Add stylesheet and script resources

Include the [theme stylesheet](https://ej2.syncfusion.com/aspnetcore/documentation/appearance/theme) and the [script reference](https://ej2.syncfusion.com/aspnetcore/documentation/common/adding-script-references) inside the `<head>` of **~/Pages/Shared/_Layout.cshtml**.

{% tabs %}
{% highlight cshtml tabtitle="_Layout.cshtml" %}

<head>
    ...
    <!-- Syncfusion ASP.NET Core controls styles -->
    <link rel="stylesheet" href="_content/Syncfusion.AspNetCore.Themes/styles/fluent2.css" />
    <!-- Syncfusion ASP.NET Core Modern Rich Text Editor script -->
    <script src="_content/Syncfusion.AspNetCore.RichTextEditorUI/scripts/sf-richtexteditor-ui.min.js"></script>
</head>

{% endhighlight %}
{% endtabs %}

## Register the Script Manager

Open the **~/Pages/Shared/_Layout.cshtml** file and register the script manager `<ejs-scripts>` at the end of the `<body>` element as follows.

{% tabs %}
{% highlight cshtml tabtitle="_Layout.cshtml" %}

<body>
    ...
    <!-- ASP.NET Core Script Manager -->
    <ejs-scripts></ejs-scripts>
</body>

{% endhighlight %}
{% endtabs %}

## Add the ASP.NET Core Modern Rich Text Editor control

Add the ASP.NET Core Modern Rich Text Editor control in the **~/Pages/Index.cshtml** file.

{% tabs %}
{% highlight cshtml tabtitle="Index.cshtml" %}

<ejs-richtexteditorui id="editor"></ejs-richtexteditorui>

{% endhighlight %}
{% endtabs %}

I> When the Modern Rich Text Editor control is rendered, the `id` attribute must be provided; otherwise, the control will fail to render.

The editor is created with no options, so it loads `EditorExtension.Basic`, the default set of features, and shows the default toolbar. To add features such as tables, images or comments, see [Extensions](./extensions).

## Run the application

{% tabcontents %}

{% tabcontent Visual Studio %}

Press <kbd>Ctrl</kbd>+<kbd>F5</kbd> (Windows) or <kbd>⌘</kbd>+<kbd>F5</kbd> (macOS) to launch the application. The Syncfusion<sup style="font-size:70%">&reg;</sup> ASP.NET Core Modern Rich Text Editor control is displayed in your default web browser.

{% endtabcontent %}

{% tabcontent Visual Studio Code %}

Open the terminal and run the following command.

{% tabs %}
{% highlight razor tabtitle="Terminal" %}

dotnet run

{% endhighlight %}
{% endtabs %}

{% endtabcontent %}

{% endtabcontents %}

![Syncfusion ASP.NET Core Modern Rich Text Editor output](images/getting-started.png)

## Troubleshoot getting started

| Problem | Cause | Solution |
| --- | --- | --- |
| The editor appears without styles | The theme stylesheet is not referenced in **_Layout.cshtml** | Add the theme `<link>` from [Add stylesheet and script resources](#add-stylesheet-and-script-resources) to the `<head>` |
| The `<ejs-richtexteditorui>` tag is rendered as plain markup | The Tag Helpers are not registered | Add `@addTagHelper *, Syncfusion.AspNetCore.RichTextEditorUI` and `@addTagHelper *, Syncfusion.AspNetCore.Base` to **_ViewImports.cshtml** |
| The editor does not render | The script reference or the `<ejs-scripts>` script manager is missing, or the `id` attribute is not set | Add the script to the `<head>`, `<ejs-scripts>` at the end of the `<body>` and an `id` to the tag |

## See also

* [Basic setup](./editor-configuration/basic-setup)
* [Extensions](./extensions)
* [Toolbar](./toolbar/toolbar)
* [Editor value](./editor-value)
* [Appearance](./appearance)
