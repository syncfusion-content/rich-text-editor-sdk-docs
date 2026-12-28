---
layout: post
title: Next.js with the React Modern Rich Text Editor | Syncfusion
description: Learn how to add the React Modern Rich Text Editor to a Next.js App Router application and render it on the client.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Use the React Modern Rich Text Editor in Next.js

This page shows how to add the Modern Rich Text Editor to a Next.js application that uses the App Router. The editor reads the browser DOM, so the page renders it in a client component.

## Prerequisites

* Node.js, as listed in [Prerequisites](../getting-started#prerequisites).
* The steps below were tested with Next.js `16` and React `19`.

## Create a Next.js application

Create the application with the Next.js CLI, and accept the default options for the App Router and TypeScript.

```bash
npx create-next-app@latest my-app
cd my-app
```

## Install the packages

Install the React Modern Rich Text Editor package and the Tailwind 3 theme. For the full steps, see [Install the Modern Rich Text Editor package](../getting-started#install-the-modern-rich-text-editor-package).

```bash
npm install @syncfusion/ej2-react-richtexteditor-ui @syncfusion/ej2-tailwind3-theme
```

## Import the theme

Add the theme import to **app/globals.css**. Replace the existing content of the file with the following line.

```css
@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css';
```

The file is imported by **app/layout.tsx**, so the theme applies to every page.

## Render the editor in a client component

Replace the content of **app/page.tsx** with the following code. The `'use client'` directive makes the page a client component, so the editor runs in the browser.

{% tabs %}
{% highlight tsx tabtitle="app/page.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/getting-started-nextjs/app/page.tsx %}
{% endhighlight %}
{% endtabs %}

The editor loads `basicExtension` through the `extensions` property. To add features, see [Extensions](../extensions). To register your license key, see [Register the license key](../getting-started#register-the-license-key).

## Run the application

Start the development server with the following command.

```bash
npm run dev
```

Open the application in the browser. The editor is displayed as shown below.

![Syncfusion React Modern Rich Text Editor in a Next.js application](../images/nextjs-getting-started.png)

To build and run the production version, use `npm run build` and then `npm run start`.

## Troubleshoot Next.js

| Problem | Cause | Solution |
| --- | --- | --- |
| The editor appears without styles | The theme is not imported in **app/globals.css**, or **app/layout.tsx** does not import it | Add the theme import to **app/globals.css** and check that **app/layout.tsx** imports `./globals.css` |
| The error `window is not defined` or a hydration error appears | The editor is rendered in a server component | Add `'use client'` at the top of the file that renders the editor |
| The editor shows a trial license message | No license key is registered | Register your license key as described in [Register the license key](../getting-started#register-the-license-key) |

## See also

* [Getting started](../getting-started)
* [Extensions](../extensions)
* [Editor value](../editor-value)
* [Appearance](../appearance)
