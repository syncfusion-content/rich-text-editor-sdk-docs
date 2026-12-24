---
layout: post
title: Getting Started with TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to get started with the TypeScript Modern Rich Text Editor and explore setup, configuration, and core feature examples.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Getting Started with TypeScript Modern Rich Text Editor

The TypeScript Modern Rich Text Editor is a WYSIWYG control for creating, editing and formatting rich text content. This page explains how to add the Modern Rich Text Editor to a Vite-based TypeScript project and run it.

## Prerequisites

* Node.js `24.13.0` or later, which includes npm.
* A terminal to run the commands on this page.

This guide uses Vite as the bundler and development server. For more information about Vite, see the [Vite documentation](https://vite.dev).

N> This guide applies to version `36.1.1` and later of `@syncfusion/ej2-richtexteditor-ui`. Earlier versions do not support the [`extensions`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#extensions) property used in this guide.

## Create a TypeScript application

Run the following command to create a TypeScript application with the Vite `vanilla-ts` template.

```bash
npm create vite@latest my-app -- --template vanilla-ts
```

The command asks whether to install the dependencies and start the application now. Select **No**, because the Syncfusion packages are not installed yet.

![Vite prompt to install dependencies and start the application](images/npm_setup.png)

Go to the project folder and install the dependencies.

```bash
cd my-app
npm install
```

## Install the Modern Rich Text Editor package

All Essential<sup style="font-size:70%">&reg;</sup> JS 2 packages are published in the public [npm registry](https://www.npmjs.com/~syncfusionorg). Run the following command to install the Modern Rich Text Editor.

```bash
npm install @syncfusion/ej2-richtexteditor-ui
```

The package installs the other Syncfusion packages the editor uses, such as `@syncfusion/ej2-headless-editor`.

## Add the CSS reference

Syncfusion provides several themes for the Modern Rich Text Editor. For the full list, see [Theme packages](https://ej2.syncfusion.com/documentation/appearance/theme#theme-packages).

Run the following command to install the [Tailwind 3](https://www.npmjs.com/package/@syncfusion/ej2-tailwind3-theme) theme package.

```bash
npm install @syncfusion/ej2-tailwind3-theme
```

The theme package includes an `index.css` file for the editor that imports the styles of the controls the editor uses. Remove the default styles from **src/style.css** and add the following import.

```css
@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css';
```

## Register the license key

Register your Syncfusion license key once, before the editor is created. To generate a key, see [How to generate a license key](https://help.syncfusion.com/common/essential-studio/licensing/how-to-generate). A free Community License is also available. Check its eligibility terms on the same page.

Add the following code to **src/main.ts**, above the editor code, and replace `YOUR_LICENSE_KEY` with your key.

```ts
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

## Add the Modern Rich Text Editor

Replace the contents of **src/main.ts** and **index.html** with the following code. The **src/main.ts** file imports **style.css** and renders the editor into the `#editor` element of **index.html**.

{% tabs %}
{% highlight ts tabtitle="main.ts" %}

import './style.css';
import { RichTextEditorUI, basicExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension]
});

editor.appendTo('#editor');

{% endhighlight %}

{% highlight css tabtitle="style.css" %}

@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css';

{% endhighlight %}

{% highlight html tabtitle="index.html" %}
<!doctype html>
<html lang="en">

<head>
  <meta charset="UTF-8" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Syncfusion TypeScript Modern Rich Text Editor</title>
</head>

<body>
  <div id="editor"></div>
  <script type="module" src="/src/main.ts"></script>
</body>

</html>

{% endhighlight %}
{% endtabs %}

The `extensions` property loads `basicExtension`, the default set of features, and the editor shows the default toolbar. To add features such as tables, images or comments, see [Extensions](./extensions).

## Run the application

Run the following command to start the development server.

```bash
npm run dev
```

Open the local URL that Vite shows in the terminal, such as `http://localhost:5173`. The Syncfusion<sup style="font-size:70%">&reg;</sup> TypeScript Modern Rich Text Editor is displayed in the browser as shown below.

![Syncfusion TypeScript Modern Rich Text Editor output](images/getting-started.png)

## Get the editor content

Call the editor's methods to read its content. `getHtml()` returns the content as an HTML string, and `getDocument()` returns it as a document object.

```ts
const html: string = editor.getHtml();       // HTML string
const documentJson = editor.getDocument();   // Document object
```

To load or save content in other formats, see [Editor value](./editor-value).

## Troubleshoot getting started

| Problem | Cause | Solution |
| --- | --- | --- |
| The editor appears without styles | The theme is not imported, or **style.css** is not imported in **src/main.ts** | Import the theme in **src/style.css** and add `import './style.css';` to **src/main.ts** |
| Vite reports that it cannot resolve the theme `index.css` | The import path is wrong or the theme package is not installed | Run `npm install @syncfusion/ej2-tailwind3-theme` and check that the path ends with `styles/richtexteditor-ui/index.css` |
| The editor does not render | No element with the ID `editor` exists in **index.html** | Add `<div id="editor"></div>` to the body of **index.html** |
| `npm run dev` fails with a Node.js version error | The installed Node.js version is too old for Vite | Install the Node.js version listed in [Prerequisites](#prerequisites) |

## See also

* [Basic setup](./editor-configuration/basic-setup)
* [Extensions](./extensions)
* [Toolbar](./toolbar/toolbar)
* [Editor value](./editor-value)
* [Appearance](./appearance)
