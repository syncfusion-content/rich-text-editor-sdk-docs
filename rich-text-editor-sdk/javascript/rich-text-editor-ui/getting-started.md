---
layout: post
title: Getting Started with JavaScript Modern Rich Text Editor | Syncfusion
description: Learn how to get started with the JavaScript Modern Rich Text Editor and explore setup, configuration, and core feature examples.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Getting Started with JavaScript Modern Rich Text Editor

The JavaScript Modern Rich Text Editor is a WYSIWYG control for creating, editing and formatting rich text content. This page explains how to add the Modern Rich Text Editor to a JavaScript application with the Syncfusion CDN scripts and run it.

## Prerequisites

* A code editor, such as Visual Studio Code.
* A local web server to run the application, such as `npx http-server` or the Visual Studio Code Live Server extension.

N> This guide applies to version `36.1.1` and later of `@syncfusion/ej2-richtexteditor-ui`. Earlier versions do not support the [`extensions`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#extensions) property used in this guide.

## Create a JavaScript application

Create a folder named `my-app`, and add an **index.html** file and an **index.js** file to it.

## Add the CSS reference

Syncfusion provides several themes for the Modern Rich Text Editor. For the full list, see [Theme packages](https://ej2.syncfusion.com/documentation/appearance/theme#theme-packages).

Add the following [Tailwind 3](https://www.npmjs.com/package/@syncfusion/ej2-tailwind3-theme) theme styles to the `<head>` of **index.html**. Keep the order shown, because the editor styles depend on the styles of the controls the editor uses.

```html
<link href="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-base/styles/tailwind3.css" rel="stylesheet" />
<link href="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-buttons/styles/tailwind3.css" rel="stylesheet" />
<link href="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-inputs/styles/tailwind3.css" rel="stylesheet" />
<link href="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-lists/styles/tailwind3.css" rel="stylesheet" />
<link href="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-dropdowns/styles/tailwind3.css" rel="stylesheet" />
<link href="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-navigations/styles/tailwind3.css" rel="stylesheet" />
<link href="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-popups/styles/tailwind3.css" rel="stylesheet" />
<link href="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-splitbuttons/styles/tailwind3.css" rel="stylesheet" />
<link href="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-richtexteditor-ui/styles/tailwind3.css" rel="stylesheet" />
```

## Add the script references

Add the following scripts to **index.html**, before **index.js**. Keep the order shown, because each script depends on the scripts above it.

```html
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-base/dist/global/ej2-base.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-data/dist/global/ej2-data.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-buttons/dist/global/ej2-buttons.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-popups/dist/global/ej2-popups.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-lists/dist/global/ej2-lists.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-inputs/dist/global/ej2-inputs.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-dropdowns/dist/global/ej2-dropdowns.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-navigations/dist/global/ej2-navigations.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-splitbuttons/dist/global/ej2-splitbuttons.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-progressbar/dist/global/ej2-progressbar.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-notifications/dist/global/ej2-notifications.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-layouts/dist/global/ej2-layouts.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-emoji-picker/dist/global/ej2-emoji-picker.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-interactive-chat/dist/global/ej2-interactive-chat.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-markdown-converter/dist/global/ej2-markdown-converter.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-headless-editor/dist/global/ej2-headless-editor.min.js" type="text/javascript"></script>
<script src="https://cdn.syncfusion.com/ej2/{{site.ej2version}}/ej2-richtexteditor-ui/dist/global/ej2-richtexteditor-ui.min.js" type="text/javascript"></script>
```

## Register the license key

Register your Syncfusion license key once, before the editor is created. To generate a key, see [How to generate a license key](https://help.syncfusion.com/common/essential-studio/licensing/how-to-generate). A free Community License is also available. Check its eligibility terms on the same page.

Add the following code to **index.js**, above the editor code, and replace `YOUR_LICENSE_KEY` with your key.

```js
ej.base.registerLicense('YOUR_LICENSE_KEY');
```

## Add the Modern Rich Text Editor

Add a host element to **index.html**, and add the following code to **index.js**. The **index.js** file creates the editor and renders it into the `#editor` element of **index.html**.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/getting-started/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/getting-started/index.html %}
{% endhighlight %}
{% endtabs %}

The editor is created with no options, so it loads `basicExtension`, the default set of features, and shows the default toolbar. To add features such as tables, images or comments, see [Extensions](./extensions).

## Run the application

Run **index.html** through a local web server, for example with the following command in the `my-app` folder. Opening the file directly with `file://` can stop the scripts from loading.

```bash
npx http-server
```

Open the local URL that the server shows in the terminal. The Syncfusion<sup style="font-size:70%">&reg;</sup> JavaScript Modern Rich Text Editor is displayed in the browser as shown below.

![Syncfusion JavaScript Modern Rich Text Editor output](images/getting-started.png)

## Get the editor content

Call the editor's methods to read its content. `getHtml()` returns the content as an HTML string, and `getDocument()` returns it as a document object.

```js
var html = editor.getHtml();          // HTML string
var documentJson = editor.getDocument(); // Document object
```

To load or save content in other formats, see [Editor value](./editor-value).

## Troubleshoot getting started

| Problem | Cause | Solution |
| --- | --- | --- |
| The editor appears without styles | A theme style reference is missing or in the wrong order | Add the style references in the order shown in [Add the CSS reference](#add-the-css-reference) |
| The console reports that `ej` or `ej.richtexteditorui` is not defined | A script reference is missing, in the wrong order, or loaded after **index.js** | Add the script references in the order shown in [Add the script references](#add-the-script-references), before **index.js** |
| Nothing renders and the console shows an error from [`appendTo`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#appendto) | No element with the ID `editor` exists in **index.html** | Add `<div id="editor"></div>` to the body of **index.html** |
| The scripts don't load | The page is opened with `file://` | Run the page through a local web server |

## See also

* [Basic setup](./editor-configuration/basic-setup)
* [Extensions](./extensions)
* [Toolbar](./toolbar/toolbar)
* [Editor value](./editor-value)
* [Appearance](./appearance)
