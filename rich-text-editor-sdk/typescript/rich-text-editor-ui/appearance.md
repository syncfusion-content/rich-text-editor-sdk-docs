---
layout: post
title: Appearance in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to apply built-in themes, customize themes with Theme Studio and style the TypeScript Modern Rich Text Editor with CSS.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Appearance in TypeScript Modern Rich Text Editor

This page covers how to style the editor with a built-in theme, a custom theme or your own CSS.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Apply a built-in theme

The Modern Rich Text Editor ships with the Syncfusion themes, such as Tailwind 3, Fluent 2, Material 3 and Bootstrap 5.3. Install a theme package and import the editor stylesheet. The stylesheet includes the styles of the controls the editor uses.

```bash
npm install @syncfusion/ej2-tailwind3-theme
```

```css
@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/rich-text-editor-ui/index.css';
```

For the full list of themes, see [Themes](https://ej2.syncfusion.com/documentation/appearance/theme#theme-packages).

N> Some popups, such as the emoji picker, are placed on the page body. Import the theme in your global stylesheet so they are styled too.

## Customize a theme with Theme Studio

Use [Theme Studio](https://ej2.syncfusion.com/themestudio/) to change theme colors and download a custom theme that includes the Modern Rich Text Editor.

## Customize styles with CSS

Add your own classes with `cssClass` and style the editor through them.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    cssClass: 'e-article-editor'
});
editor.appendTo('#editor');
```

```css
.e-article-editor {
    border-radius: 8px;
}
```

## Use the editor with Tailwind CSS

Tailwind's base styles (Preflight) reset list markers, headings and other elements that the editor content relies on. If lists or headings look unstyled in the editor, exclude the editor content from Preflight or restore those styles inside the editor.

## See also

* [Basic setup](./editor-configuration/basic-setup)
* [Globalization](./globalization)
