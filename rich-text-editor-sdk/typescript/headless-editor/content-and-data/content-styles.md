---
layout: post
title: Content Styles in TypeScript Headless Editor | Syncfusion
description: Learn how to load and customize content styles for displaying TypeScript Headless Editor documents outside the editor.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Content Styles in TypeScript Headless Editor

The Headless Editor theme provides separate CSS entry points for displaying document content and for the interactive editor. Use the content styles when rendering editor-generated HTML outside the editor, such as in a read-only view or published page. The content styles format the document elements without adding the interactive editor behavior and UI. For exporting HTML with inline styles, see [HTML Content](html-content).

## Load the content styles

Install the theme package for the theme used by your application. For example, to use Tailwind 3:

```bash
npm install @syncfusion/ej2-tailwind3-theme
```

Import the standalone content styles in your application stylesheet:

```css
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/content-styles/index.css";
```

Wrap the rendered HTML with the `.e-headless-editor` class so the content styles are applied:

```html
<article class="e-headless-editor">
  <h1>Release notes</h1>
  <p>Review the latest changes.</p>
</article>
```

For an interactive editor, import `styles/headless-editor/index.css` instead. That entry point includes the content styles as well as the interactive editor styles, so you do not need to import both entry points for the same editor.

## Customize content styles

The content styles expose CSS custom properties for typography, colors, borders, and built-in content elements. Declare overrides after the theme import. You can set them on `:root` for application-wide content styling or on a container to scope them to a particular content view.

```css
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/content-styles/index.css";

:root {
  --editor-content-font-family: Arial, sans-serif;
  --editor-content-bg-color: #ffffff;
  --editor-content-text-color: #242424;
  --editor-content-link-anchor-color: #5b3cc4;
  --editor-content-inline-code-bg-color: #f3f0fa;
}
```

The available content-style variables are:

| Variable | Controls |
|---|---|
| `--editor-content-font-family` | Font family for document content. |
| `--editor-content-bg-color` | Content background color and the default callout tip and table body background. |
| `--editor-content-text-color` | Default content text color and callout tip text color. |
| `--editor-content-block-placeholder-color` | Placeholder text color for content blocks. |
| `--editor-content-blockquote-border-color` | Blockquote border color. |
| `--editor-content-callout-border-radius` | Corner radius of callout blocks. |
| `--editor-content-callout-tip-text-color` | Tip callout text color. |
| `--editor-content-callout-tip-bg-color` | Tip callout background color. |
| `--editor-content-callout-info-text-color` | Info callout text color. |
| `--editor-content-callout-info-bg-color` | Info callout background color. |
| `--editor-content-callout-note-text-color` | Note callout text color. |
| `--editor-content-callout-note-bg-color` | Note callout background color. |
| `--editor-content-callout-warning-text-color` | Warning callout text color. |
| `--editor-content-callout-warning-bg-color` | Warning callout background color. |
| `--editor-content-callout-error-text-color` | Error callout text color. |
| `--editor-content-callout-error-bg-color` | Error callout background color. |
| `--editor-content-callout-success-text-color` | Success callout text color. |
| `--editor-content-callout-success-bg-color` | Success callout background color. |
| `--editor-content-divider-border-color` | Horizontal divider border color. |
| `--editor-content-link-anchor-color` | Link text color. |
| `--editor-content-inline-code-border-radius` | Corner radius of inline code. |
| `--editor-content-inline-code-bg-color` | Inline code background color. |
| `--editor-content-inline-code-text-color` | Inline code text color. |
| `--editor-content-checkbox-border-radius` | Corner radius of checkbox controls in content. |
| `--editor-content-checklist-marker-border-color` | Unchecked checklist marker border color. |
| `--editor-content-checklist-marker-checked-bg-color` | Checked checklist marker background color. |
| `--editor-content-checklist-marker-checked-border-color` | Checked checklist marker border color. |
| `--editor-content-table-border-color` | Table border color. |
| `--editor-content-table-header-row-bg-color` | Table header row background color. |
| `--editor-content-table-header-color` | Table header text color. |
| `--editor-content-table-body-row-bg-color` | Table body row background color. |
| `--editor-content-table-body-color` | Table body text color. |
| `--editor-content-code-block-border-radius` | Corner radius of code blocks. |
| `--editor-content-code-block-container-border-color` | Code block container border color. |
| `--editor-content-code-block-container-bg-color` | Code block container background color. |
| `--editor-content-code-block-pre-radius` | Corner radius of the code block's `pre` element. |

## Customize the interactive editor

The `--editor-content-*` variables customize document content, not the editor's interactive UI. To customize interactive controls and other editor chrome, override the CSS variables provided by the selected Syncfusion theme after importing `styles/headless-editor/index.css`. See [Themes using CSS Variables](https://ej2.syncfusion.com/documentation/appearance/css-variables) for the theme variable conventions and usage.
