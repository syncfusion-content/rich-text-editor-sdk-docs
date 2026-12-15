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

`editor.getHtmlWithInlineStyles()` returns the document as HTML in which the matching CSS declarations are written into each element's `style` attribute. The result renders the same without the editor stylesheet, which makes it suitable for emails, CMS fields, and other places that do not load your CSS.

The method is asynchronous and returns a `Promise<string>`. It does not change the editor state or the live DOM.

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

N> The CSS inliner and the bundled content styles are loaded only when you import this extension. Applications that do not import it do not include them.

Without the extension, `getHtmlWithInlineStyles()` logs a diagnostic warning and resolves an empty string.

### Getting HTML with Inline Styles

Call the method with no arguments to use the default styles:

```ts
const html: string = await editor.getHtmlWithInlineStyles();
```

The output is wrapped in `.e-headless-editor` and `.ProseMirror` containers, because the content styles are scoped to them. Tables are wrapped in a `div` with the class `tableWrapper`, which the content styles also target.

### Options

`getHtmlWithInlineStyles({ stylesheets, inlineCss })` accepts these options. Both are optional.

| Option | Type | Description |
|--------|------|-------------|
| `stylesheets` | `string[]` | Stylesheets applied in order. A later entry overrides an earlier one. Each entry is CSS text or a URL or path to a stylesheet. When omitted, the bundled Tailwind 3 content styles are used. |
| `inlineCss` | `string` | CSS text applied after every stylesheet, so it overrides them. |

An entry in `stylesheets` is treated as a location to fetch when it has no braces or whitespace and is one of the following:

- An `http://` or `https://` URL.
- A path that starts with `/`, `./` or `../`.
- A file name that ends in `.css`.

Anything else is used as CSS text. Relative paths are resolved against the page address. Fetched stylesheets are cached by URL, and a failed request is not cached, so it can be retried.

Write selectors under `.e-headless-editor`, because that is the wrapper the exported HTML carries:

```ts
const html: string = await editor.getHtmlWithInlineStyles({
  stylesheets: [
    '.e-headless-editor h2 { color: #b91c1c; }',
    'https://cdn.example.com/content.css'
  ],
  inlineCss: '.e-headless-editor h2 { color: #15803d; }'
});
```

### Default Stylesheet Behavior

The styles applied depend on which options you pass:

| Call | Styles applied |
|------|----------------|
| `getHtmlWithInlineStyles()` or `getHtmlWithInlineStyles({})` | Bundled Tailwind 3 content styles. |
| `{ inlineCss }` only | Bundled Tailwind 3 content styles, then `inlineCss`. |
| `{ stylesheets }` | Only your stylesheets. The bundled styles are not applied. |
| `{ stylesheets, inlineCss }` | Your stylesheets, then `inlineCss`. |

Passing `stylesheets` replaces the defaults instead of adding to them. Passing `stylesheets: []` applies no stylesheet. To keep the bundled styles and add your own rules, pass only `inlineCss`.

### Setting Defaults on the Extension

You can set `stylesheets` and `inlineCss` once as options of the extension, so every call uses them. Use `configure()` on the extension when you register it:

```ts
const editor = HeadlessEditor.create({
  extensions: [
    basicExtensions,
    inlineStylesExportExtension.configure({
      stylesheets: ['https://cdn.example.com/content.css'],
      inlineCss: '.e-headless-editor p { margin: 0; }'
    })
  ]
});
```

Options passed to a call are merged with these defaults:

| Option | Extension default | Call-time option | Result |
|--------|-------------------|------------------|--------|
| `stylesheets` | Set | Set | The call-time list replaces the default list. |
| `stylesheets` | Set | Not set | The default list is used. |
| `stylesheets` | Not set | Not set | Bundled Tailwind 3 content styles. |
| `inlineCss` | Set | Set | The default `inlineCss` is applied first, then the call-time `inlineCss`. |

### Failure Handling

This method does not fail the way `getHtml()` does. Some problems resolve an empty string, and an unreachable stylesheet rejects the promise.

| Situation | Result |
|-----------|--------|
| The extension is not registered | Resolves `''` and logs a diagnostic warning. |
| `options` is not an object, for example a string, a number or an array | Resolves `''`. |
| An error occurs while applying the styles | Resolves `''`. |
| A stylesheet URL cannot be loaded | Rejects with an `Error`. |

A stylesheet URL cannot be loaded when the scheme is not `http` or `https`, the request fails, the HTTP status is not successful, the response is not `text/css`, or the file is larger than 2 MB.

Wrap the call in `try/catch` and check for an empty string:

```ts
try {
  const html: string = await editor.getHtmlWithInlineStyles({
    stylesheets: ['https://cdn.example.com/content.css']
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