---
layout: post
title: Nuxt with the Vue Modern Rich Text Editor | Syncfusion
description: Learn how to add the Vue Modern Rich Text Editor to a Nuxt application and render it on the client only.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Use the Vue Modern Rich Text Editor in Nuxt

This page shows how to add the Modern Rich Text Editor to a Nuxt application. The editor reads the browser DOM, so the page renders it on the client only, inside the `<ClientOnly>` component.

## Prerequisites

* Node.js, as listed in [Prerequisites](../getting-started#prerequisites).
* The steps below were tested with Nuxt `4` and Vue `3.5`.

## Create a Nuxt application

Create the application with the Nuxt CLI.

```bash
npx nuxi@latest init my-app
cd my-app
npm install
```

## Install the packages

Install the Vue Modern Rich Text Editor package and the Tailwind 3 theme. For the full steps, see [Install the Modern Rich Text Editor package](../getting-started).

```bash
npm install @syncfusion/ej2-vue-richtexteditor-ui @syncfusion/ej2-tailwind3-theme
```

## Create the root component

Nuxt renders the page in **app.vue**. Replace the content of the file with the following code so that it renders the page in **pages/index.vue**.

{% tabs %}
{% highlight html tabtitle="app.vue" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/getting-started-nuxt/app.vue %}
{% endhighlight %}
{% endtabs %}

## Render the editor on the client

Create **pages/index.vue** with the following code. The `<ClientOnly>` component renders the editor in the browser only, and the `<style>` block imports the theme.

{% tabs %}
{% highlight html tabtitle="pages/index.vue" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/getting-started-nuxt/pages/index.vue %}
{% endhighlight %}
{% endtabs %}

The editor loads `basicExtension` through the `extensions` property. To add features, see [Extensions](../extensions). To register your license key, see [Register the license key](../getting-started#register-the-license-key).

## Run the application

Start the development server with the following command.

```bash
npm run dev
```

Open the application in the browser. The editor is displayed as shown below.

![Syncfusion Vue Modern Rich Text Editor in a Nuxt application](../images/nuxt-getting-started.png)

To build and run the production version, use `npm run build` and then `npm run preview`.

## Troubleshoot Nuxt

| Problem | Cause | Solution |
| --- | --- | --- |
| The editor appears without styles | The theme is not imported in the `<style>` block of **pages/index.vue** | Add the theme import to the `<style>` block of **pages/index.vue** |
| The editor is not rendered on the server | The editor is outside `<ClientOnly>` | Wrap `<ejs-richtexteditor-ui>` in `<ClientOnly>` |
| The page is blank and the page does not show the editor | **app.vue** does not render `<NuxtPage />` | Add `<NuxtPage />` to the template of **app.vue** |
| The editor shows a trial license message | No license key is registered | Register your license key as described in [Register the license key](../getting-started#register-the-license-key) |

## See also

* [Getting started](../getting-started)
* [Extensions](../extensions)
* [Editor value](../editor-value)
* [Appearance](../appearance)
