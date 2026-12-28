---
layout: post
title: HTML Content in TypeScript Headless Editor | Syncfusion 
description: Learn how the Syncfusion TypeScript Headless Editor loads and exports HTML through the schema-driven parsing and serialization pipeline.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# HTML Content in TypeScript Headless Editor

The Headless Editor loads HTML through a schema-driven parsing pipeline and exports HTML through a schema-driven serialization pipeline. Both directions are governed by the schema and the extensions registered with the editor, not by a fixed public allow-list of HTML tags.

This page covers:

- [Loading HTML Content](#loading-html-content) – assigning HTML at creation and on a live editor.
- [Exporting HTML Content](#exporting-html-content) – reading the current document as an HTML string.
- [Exporting HTML with Inline Styles](#exporting-html-with-inline-styles) – writing the content styles into `style` attributes.

## Loading HTML Content

HTML can be assigned to the editor at two points: when the editor is created, through `EditorConfig.content`; and on a mounted editor, through `editor.setContent(html)`. Both entry points go through the same schema-driven parsing pipeline.

### At Creation

Pass an HTML string as the `content` property of `EditorConfig` to seed the editor with HTML on first mount:

```ts
import { HeadlessEditor } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
  content: '<h1>Welcome</h1><p>Start typing...</p>'
});
```

If both `EditorConfig.document` (JSON) and `EditorConfig.content` (HTML) are provided, `document` takes precedence and `content` is ignored.

N> `EditorConfig.content` is read once at creation. To replace the content of a live editor, use `editor.setContent(html)` instead. It replaces the document in a single transaction while preserving the editor instance, plugins, and undo history.

### On a Live Editor

On a mounted editor, `editor.setContent(html)` replaces the current document with the parsed HTML in a single transaction. Pass an empty or whitespace-only string to reset the document to a single empty paragraph:

```ts
// Replace the document with HTML
editor.setContent('<h1>New Title</h1><p>Fresh content.</p>');

// Reset the document to a single empty paragraph
editor.setContent('');
```

`setContent()` returns `true` when the HTML is parsed and dispatched, and `false` when parsing fails. On failure, the existing document and selection are left untouched, no events fire, and a diagnostic warning is emitted.

### Schema-driven Parsing

Both `EditorConfig.content` and `editor.setContent(html)` parse HTML through the same pipeline: the registered ProseMirror schema, with every `parseDOM` rule contributed by the loaded extensions, is used to convert the HTML into the editor's document tree.

The HTML elements recognized depend on the schema and registered extensions. There is no public, fixed allow-list or deny-list of HTML tags. Tags that are not recognized by any extension are not included in the document model.

N> HTML loading is not run through the clipboard sanitizer. The clipboard sanitizer is handled separately by the clipboard pipeline and does not apply to `setContent()` or `EditorConfig.content`.

The HTML recognized during loading depends on the schema and extensions registered with the editor.

## Exporting HTML Content

The Headless Editor exposes a single HTML export method on a mounted editor.

### Getting HTML

`editor.getHtml()` returns the current document serialized as an HTML string:

```ts
const html: string = editor.getHtml();
console.log(html); // "<p>Hello <strong>world</strong></p>"
```

If an error occurs during serialization, `getHtml()` returns an empty string instead of throwing.

`getHtml()` returns markup without styles. To show the HTML where the editor stylesheet is not loaded, such as in an email, use [`getHtmlWithInlineStyles()`](#exporting-html-with-inline-styles).

### Schema-driven Serialization

Serialization is driven by the same schema and extensions that govern parsing. Each registered extension contributes a `toDOM` specification that defines how its node and mark types are rendered to HTML. The string returned by `getHtml()` therefore reflects the extensions you have loaded. Adding an extension can change the HTML output for its node types.

The HTML returned by `getHtml()` is serialized according to the same schema and extensions used when loading HTML content.

{% tabs %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/headless-editor/content-and-data/html-content/index.ts%}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/headless-editor/content-and-data/html-content/index.html %}
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}

@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/headless-editor/index.css';

{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/headless-editor/content-and-data/html-content/" %}

## Exporting HTML with Inline Styles

`editor.getHtmlWithInlineStyles()` returns the document as HTML with the CSS written into each element's `style` attribute. Use it for emails, content management systems, and other places that do not load your stylesheet. The method returns a `Promise<string>` that resolves to the styled HTML.

You can set the export styles in two ways:

- **Method-level configuration:** pass an options object to each call, with `editor.getHtmlWithInlineStyles(options)`.
- **Extension-level configuration:** set the options once when you register the extension, with `inlineStylesExportExtension.configure(options)`. Every call then uses them.

### Registering the Extension

The method needs `inlineStylesExportExtension`, which is not part of `basicExtensions`. Register it when you create the editor:

```ts
import { HeadlessEditor, basicExtensions, inlineStylesExportExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
  extensions: [basicExtensions, inlineStylesExportExtension],
  content: '<h2>Report</h2><p>Quarterly <strong>summary</strong>.</p>',
  contentFormat: 'html'
});
```

N> `contentFormat` defaults to `'json'`. Set it to `'html'` when `content` is an HTML string, or the content is not loaded.

### Getting HTML with Inline Styles

Call the method with no arguments to use the default styles:

```ts
const html: string = await editor.getHtmlWithInlineStyles();
```

### Options

The options object, `HtmlWithInlineStylesOptions`, is the payload that sets the export styles. Both properties are optional, and you can leave out the whole object. The same object works with both configuration approaches: pass it to `getHtmlWithInlineStyles()` for one call, or to `configure()` for every call.

| Option | Type | Description |
|--------|------|-------------|
| `stylesheets` | `string[]` | CSS file paths or CDN stylesheet URLs. The styles are applied in the order listed. When omitted, the bundled Tailwind 3 content styles are used. |
| `inlineCss` | `string` | CSS rules as a string. Applied after the stylesheets, so its rules override them. Use it to customize the content styles or override their CSS variables. |

### Using a Local CSS File

Pass the public path of a CSS file that your application serves:

```ts
const html: string = await editor.getHtmlWithInlineStyles({
  stylesheets: ['/content-styles.css']
});
```

Place the file in the folder your project serves as static assets, so that it is available at a public URL. The folder depends on your project setup:

| Platform | CSS file location | Example stylesheet path |
|----------|-------------------|-------------------------|
| TypeScript | `public/` directory | `/content-styles.css` |

### Using a CDN Stylesheet

Pass the URL of a stylesheet hosted on a CDN:

```ts
const html: string = await editor.getHtmlWithInlineStyles({
  stylesheets: ['https://cdn.example.com/styles/content-styles.css']
});
```

### Using Custom Inline CSS

Pass CSS rules as a string in `inlineCss`. For the available `--editor-content-*` variables, see [Content Styles](../content-styles).

```ts
const html: string = await editor.getHtmlWithInlineStyles({
  inlineCss: `
    .e-headless-editor {
      --editor-content-font-family: Arial, sans-serif;
      --editor-content-text-color: #242424;
      --editor-content-link-anchor-color: #5b3cc4;
    }
  `
});
```

You can also pass regular CSS rules, such as `h2 { color: green; }`. The customized styles are resolved and written inline in the returned HTML.

### Default Stylesheet Behavior

| Call | Styles applied |
|------|----------------|
| No options | Bundled Tailwind 3 content styles. |
| `{ inlineCss }` only | Bundled Tailwind 3 content styles, then `inlineCss`. |
| `{ stylesheets }` | Only your stylesheets. |
| `{ stylesheets, inlineCss }` | Your stylesheets, then `inlineCss`. |

### Setting Defaults on the Extension

Set `stylesheets` and `inlineCss` once with `configure()` so every call uses them:

```ts
const editor = HeadlessEditor.create({
  extensions: [
    basicExtensions,
    inlineStylesExportExtension.configure({
      stylesheets: ['/content-styles.css'],
      inlineCss: 'p { margin: 0; }'
    })
  ]
});
```

### Failure Handling

| Situation | Result |
|-----------|--------|
| The extension is not registered | Resolves `''` and logs a warning. |
| The options are invalid, or applying the styles fails | Resolves `''`. |
| A stylesheet cannot be loaded | Rejects with an `Error`. |

Wrap the call in `try/catch`:

```ts
try {
  const html: string = await editor.getHtmlWithInlineStyles({
    stylesheets: ['/content-styles.css']
  });
  if (html === '') {
    console.warn('Nothing was exported. Check that the extension is registered.');
  }
} catch (error) {
  console.error('A stylesheet could not be loaded:', error);
}
```

The following sample registers the extension and exports HTML with the default styles, with custom styles, and with an unreachable stylesheet:

{% tabs %}
{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/headless-editor/content-and-data/html-content-inline-styles/index.ts%}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/headless-editor/content-and-data/html-content-inline-styles/index.html %}
{% endhighlight %}
{% highlight css tabtitle="styles.css" %}

@import '../node_modules/@syncfusion/ej2-tailwind3-theme/styles/headless-editor/index.css';

{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/headless-editor/content-and-data/html-content-inline-styles/" %}