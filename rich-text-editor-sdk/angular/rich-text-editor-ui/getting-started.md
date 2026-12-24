---
layout: post
title: Getting Started with Angular Modern Rich Text Editor | Syncfusion
description: Learn how to get started with the Angular Modern Rich Text Editor and explore setup, configuration, and core feature examples.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Getting Started with Angular Modern Rich Text Editor

The Angular Modern Rich Text Editor is a WYSIWYG control for creating, editing and formatting rich text content. This page explains how to add the Modern Rich Text Editor to an Angular CLI project and run it.

## Prerequisites

* Node.js `24.13.0` or later, which includes npm.
* Angular `14` or later, which supports standalone components.
* A terminal to run the commands on this page.

This guide uses the Angular CLI to create and run the application. For more information about the Angular CLI, see the [Angular CLI documentation](https://angular.dev/tools/cli).

N> This guide applies to version `36.1.1` and later of `@syncfusion/ej2-angular-richtexteditor-ui`. Earlier versions do not support the `extensions` property used in this guide.

## Create an Angular application

Run the following commands to install the Angular CLI and create an Angular application.

```bash
npm install -g @angular/cli
ng new my-app
```

The command asks which stylesheet format to use. Select **CSS**.

![Angular CLI prompt to choose the stylesheet format](images/Initial-setup.png)

The command then asks whether to enable Server-Side Rendering (SSR) and Static Site Generation (SSG), and which AI tools to configure. Select **No** for Server-Side Rendering (SSR) and Static Site Generation (SSG), which is the setup this guide uses. The editor reads the browser DOM, so if you choose SSR, render the editor only in the browser.

![Angular CLI prompt for Server-Side Rendering](images/SSR.png)

Go to the project folder.

```bash
cd my-app
```

## Install the Modern Rich Text Editor package

All Essential<sup style="font-size:70%">&reg;</sup> JS 2 packages are published in the public [npm registry](https://www.npmjs.com/~syncfusionorg). Run the following command to install the Modern Rich Text Editor.

```bash
npm install @syncfusion/ej2-angular-richtexteditor-ui
```

The package installs the other Syncfusion packages the editor uses, such as `@syncfusion/ej2-headless-editor`.

## Add the CSS reference

Syncfusion provides several themes for the Modern Rich Text Editor. For the full list, see [Theme packages](https://ej2.syncfusion.com/angular/documentation/appearance/overview).

Run the following command to install the [Tailwind 3](https://www.npmjs.com/package/@syncfusion/ej2-tailwind3-theme) theme package.

```bash
npm install @syncfusion/ej2-tailwind3-theme
```

The theme package includes an `index.css` file for the editor that imports the styles of the controls the editor uses. Remove the default styles from **src/styles.css** and add the following import.

```css
@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css';
```

## Register the license key

Register your Syncfusion license key once, before the editor is created. To generate a key, see [How to generate a license key](https://help.syncfusion.com/common/essential-studio/licensing/how-to-generate). A free Community License is also available. Check its eligibility terms on the same page.

Add the following code to **src/main.ts**, above the bootstrap call, and replace `YOUR_LICENSE_KEY` with your key.

```ts
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

## Add the Modern Rich Text Editor

Replace the contents of **src/app/app.ts** with the following code. The **src/app/app.ts** file imports `RichTextEditorUIModule` and renders the editor with the `<ejs-richtexteditor-ui>` tag.

{% tabs %}
{% highlight ts tabtitle="app.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/getting-started/src/app.component.ts %}
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}

@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css';

{% endhighlight %}
{% endtabs %}

The `extensions` property loads `basicExtension`, the default set of features, and the editor shows the default toolbar. To add features such as tables, images or comments, see [Extensions](./extensions).

## Run the application

Run the following command to start the development server.

```bash
ng serve --open
```

The browser opens the local URL that the Angular CLI shows in the terminal, such as `http://localhost:4200`. The Syncfusion<sup style="font-size:70%">&reg;</sup> Angular Modern Rich Text Editor is displayed in the browser as shown below.

![Syncfusion Angular Modern Rich Text Editor output](images/getting-started.png)

## Get the editor content

Call the editor's methods to read its content. `getHtml()` returns the content as an HTML string, and `getDocument()` returns it as a document object. Call them on the editor instance, for example through a `@ViewChild` reference.

```ts
const html: string = editor.getHtml();       // HTML string
const documentJson = editor.getDocument();   // Document object
```

To load or save content in other formats, see [Editor value](./editor-value).

## Troubleshoot getting started

| Problem | Cause | Solution |
| --- | --- | --- |
| The editor appears without styles | The theme is not imported in **src/styles.css** | Import the theme in **src/styles.css** |
| The build reports that it cannot resolve the theme `index.css` | The import path is wrong or the theme package is not installed | Run `npm install @syncfusion/ej2-tailwind3-theme` and check that the path ends with `styles/richtexteditor-ui/index.css` |
| The build reports that `ejs-richtexteditor-ui` is not a known element | `RichTextEditorUIModule` is not in the component's `imports` | Add `RichTextEditorUIModule` to the `imports` of the component |
| `ng serve` fails with a Node.js version error | The installed Node.js version is too old for the Angular CLI | Install the Node.js version listed in [Prerequisites](#prerequisites) |

## See also

* [Basic setup](./editor-configuration/basic-setup)
* [Extensions](./extensions)
* [Toolbar](./toolbar/toolbar)
* [Editor value](./editor-value)
* [Appearance](./appearance)
