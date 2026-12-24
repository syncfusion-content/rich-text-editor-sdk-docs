---
layout: post
title: Getting Started with Vue Modern Rich Text Editor | Syncfusion
description: Learn how to get started with the Vue Modern Rich Text Editor and explore setup, configuration, and core feature examples.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Getting Started with Vue Modern Rich Text Editor

The Vue Modern Rich Text Editor is a WYSIWYG control for creating, editing and formatting rich text content. This page explains how to add the Modern Rich Text Editor to a Vite-based Vue project and run it.

## Prerequisites

* Node.js `24.13.0` or later, which includes npm.
* Vue `3` or later, with the Vite `vue-ts` template used on this page.
* A terminal to run the commands on this page.

This guide uses Vite as the bundler and development server. For more information about Vite, see the [Vite documentation](https://vite.dev).

N> This guide applies to version `36.1.1` and later of `@syncfusion/ej2-vue-richtexteditor-ui`. Earlier versions do not support the `extensions` property used in this guide.

## Create a Vue application

Run the following command to create a Vue application with the Vite `vue-ts` template.

```bash
npm create vite@latest my-app -- --template vue-ts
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
npm install @syncfusion/ej2-vue-richtexteditor-ui
```

The package installs the other Syncfusion packages the editor uses, such as `@syncfusion/ej2-headless-editor`.

## Add the CSS reference

Syncfusion provides several themes for the Modern Rich Text Editor. For the full list, see [Theme packages](https://ej2.syncfusion.com/vue/documentation/appearance/theme#theme-packages).

Run the following command to install the [Tailwind 3](https://www.npmjs.com/package/@syncfusion/ej2-tailwind3-theme) theme package.

```bash
npm install @syncfusion/ej2-tailwind3-theme
```

The theme package includes an `index.css` file for the editor that imports the styles of the controls the editor uses. Clear the default styles in **src/style.css** so they do not affect the editor. Then import the theme in the `<style>` section of **src/App.vue**.

```css
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
```

## Register the license key

Register your Syncfusion license key once, before the editor is created. To generate a key, see [How to generate a license key](https://help.syncfusion.com/common/essential-studio/licensing/how-to-generate). A free Community License is also available. Check its eligibility terms on the same page.

Add the following code to **src/main.ts**, above the code that creates the app, and replace `YOUR_LICENSE_KEY` with your key.

```ts
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

## Add the Modern Rich Text Editor

Replace the contents of **src/App.vue** with the following code. The **src/App.vue** file imports `RichTextEditorUIComponent`, renders the editor with the `<ejs-richtexteditor-ui>` tag and imports the theme.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/getting-started/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/getting-started/app.vue %}
{% endhighlight %}
{% endtabs %}

The `extensions` property loads `basicExtension`, the default set of features, and the editor shows the default toolbar. To add features such as tables, images or comments, see [Extensions](./extensions).

## Run the application

Run the following command to start the development server.

```bash
npm run dev
```

Open the local URL that Vite shows in the terminal, such as `http://localhost:5173`. The Syncfusion<sup style="font-size:70%">&reg;</sup> Vue Modern Rich Text Editor is displayed in the browser as shown below.

![Syncfusion Vue Modern Rich Text Editor output](images/getting-started.png)

## Get the editor content

Call the editor's methods to read its content. `getHtml()` returns the content as an HTML string, and `getDocument()` returns it as a document object. Call them on the editor instance, for example through a template `ref`.

```ts
const html: string = editor.getHtml();       // HTML string
const documentJson = editor.getDocument();   // Document object
```

To load or save content in other formats, see [Editor value](./editor-value).

## Use the editor in Nuxt

The editor reads the browser DOM, so render it on the client only. In Nuxt 3, wrap the editor in the built-in `<ClientOnly>` component, as shown in **pages/index.vue**. Install the packages and add the theme as described above.

```vue
<template>
    <ClientOnly>
        <ejs-richtexteditor-ui :extensions="extensions"></ejs-richtexteditor-ui>
    </ClientOnly>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension];
</script>
```

## Troubleshoot getting started

| Problem | Cause | Solution |
| --- | --- | --- |
| The editor appears without styles | The theme is not imported in the `<style>` block of **src/App.vue** | Add the theme import to the `<style>` block of **src/App.vue** |
| Vite reports that it cannot resolve the theme `index.css` | The import path is wrong or the theme package is not installed | Run `npm install @syncfusion/ej2-tailwind3-theme` and check that the path ends with `styles/richtexteditor-ui/index.css` |
| The editor does not render | `RichTextEditorUIComponent` is not imported or registered | Import `RichTextEditorUIComponent` in **src/App.vue**, and register it as `ejs-richtexteditor-ui` in the Options API |
| `npm run dev` fails with a Node.js version error | The installed Node.js version is too old for Vite | Install the Node.js version listed in [Prerequisites](#prerequisites) |

## See also

* [Basic setup](./editor-configuration/basic-setup)
* [Extensions](./extensions)
* [Toolbar](./toolbar/toolbar)
* [Editor value](./editor-value)
* [Appearance](./appearance)
