---
layout: post
title: Markdown Content in TypeScript Headless Editor | Syncfusion
description: Learn how the Syncfusion TypeScript Headless Editor loads and exports Markdown, including setMarkdown, getMarkdown, the markdown content format, and paste conversion.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Markdown Content in TypeScript Headless Editor

The Headless Editor imports and exports Markdown through the `markdownExtension`. The extension builds a parser and a serializer that are bound to the editor's schema. Markdown is parsed directly into the document. It is not converted to HTML first.

This page covers:

- [Register the Markdown extension](#register-the-markdown-extension) – required for every Markdown feature.
- [Loading Markdown Content](#loading-markdown-content) – at creation and on a live editor.
- [Exporting Markdown Content](#exporting-markdown-content) – reading the document as Markdown.
- [Markdown paste conversion](#markdown-paste-conversion) – turning pasted Markdown into formatted content.

## Register the Markdown extension

`getMarkdown()`, `setMarkdown()`, the `'markdown'` content format, and paste conversion all need `markdownExtension`. Without it, `getMarkdown()` returns an empty string, `setMarkdown()` returns `false`, and the editor logs a diagnostic warning.

```ts
import { HeadlessEditor, basicExtensions, markdownExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [basicExtensions, markdownExtension]
});
```

### Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `allowHtml` | `boolean` | `true` | Imports raw HTML blocks inside Markdown through the schema's `parseDOM` rules, so custom blocks such as `<div data-type="callout">` survive a round trip. When `false`, only standard Markdown is read. Inline HTML tags are never imported. |
| `enablePasteConversion` | `boolean` | `true` | Converts pasted Markdown text into formatted content. When `false`, the Markdown characters stay in the document as typed. |

```ts
const editor = HeadlessEditor.create({
    extensions: [
        basicExtensions,
        markdownExtension.configure({
            allowHtml: false,
            enablePasteConversion: false
        })
    ]
});
```

Imported HTML always passes through the editor's HTML sanitizer before it reaches the schema. Script tags, event handlers, and script-bearing URLs do not enter the document. `allowHtml` affects import only. Export still writes a node with no Markdown form as an HTML block so its content is not lost.

## Loading Markdown Content

You can load Markdown when you create the editor and on a live editor.

### At Creation

Set `contentFormat` to `'markdown'` and pass the Markdown string as `content`:

```ts
import { HeadlessEditor, basicExtensions, markdownExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [basicExtensions, markdownExtension],
    content: '# Welcome\n\nThis is **Markdown**.',
    contentFormat: 'markdown'
});
```

The default `contentFormat` is `'json'`. If you also pass `document`, `document` takes precedence and `content` is ignored. If the Markdown extension is not registered, the editor starts with an empty document and logs a warning. If parsing fails, the editor also falls back to an empty document.

### On a Live Editor

`editor.setMarkdown(markdown)` replaces the whole document with the parsed Markdown:

```ts
const replaced: boolean = editor.setMarkdown('# Getting Started\n\nThis is **bold** text.\n');
```

`setMarkdown()` works like `setContent()`: the view, plugins, and undo history stay in place, `contentChanged` and `documentChanged` fire once, the replacement is a single undo step, and the selection moves to the start of the new document.

| Case | Result |
|------|--------|
| Parsing succeeds | Returns `true`. |
| Empty or whitespace-only string | Resets the document to one empty paragraph. |
| Argument is not a string | Returns `false` and logs a warning. |
| Markdown extension is not registered | Returns `false` and logs a warning. |
| Parsing fails | Returns `false`, keeps the existing content, and logs a warning. |

When an HTML block in the Markdown matches no schema node, the block is dropped and a diagnostic warning names the first 80 characters of it.

### Supported Markdown

The parser reads these Markdown elements into the matching editor nodes and marks:

| Markdown | Editor node or mark |
|----------|---------------------|
| Paragraphs, headings | `paragraph`, `heading` |
| Blockquotes | `blockquote` |
| Bullet and ordered lists | `bulletList`, `orderedList`, `listItem` |
| Task lists | `taskList`, `taskItem` |
| Indented and fenced code | `codeBlock` |
| Horizontal rules | `horizontalRule` |
| Tables | `table`, `tableRow`, `tableCell`, `tableHeader` |
| Images | `image` |
| Hard breaks | `hard_break` |
| Emphasis, strong, strikethrough | `italic`, `bold`, `strikethrough` marks |
| Links, inline code | `link`, `code` marks |

The matching extensions must be registered. For example, tables need the [Table](../extensions/nodes/table.md) extension.

## Exporting Markdown Content

`editor.getMarkdown()` returns the current document as a Markdown string:

```ts
const markdown: string = editor.getMarkdown();
console.log(markdown); // "# Hello\n\n- one\n- two\n"
```

It returns an empty string when serialization fails or when the Markdown extension is not registered.

### Output syntax

| Content | Markdown output |
|---------|-----------------|
| Bold | `**text**` |
| Italic | `*text*` |
| Strikethrough | `~~text~~` |
| Bullet list item | `- item` |
| Ordered list item | `1. item`, numbered from the list's start value |
| Task list item | `- [ ] item` or `- [x] item` |
| Horizontal rule | `---` |
| Mention | The visible text, such as `@Manikandan`. Markdown has no mention syntax, so the `id` is not kept. |

Callouts, collapsible sections, inline images, and other custom nodes with no Markdown form are written as HTML blocks so their content is not lost.

## Markdown paste conversion

When `enablePasteConversion` is `true`, the editor checks the clipboard text on paste. If it looks like Markdown, the editor parses it and inserts formatted nodes instead of plain text.

- One structural signal is enough: a heading, list, code fence, blockquote, table, or horizontal rule.
- Inline signals such as `**bold**`, `*italic*`, or `` `code` `` need at least two matches, so an ordinary sentence with one `**` is left alone.
- Text shorter than three characters is never converted.
- HTML that holds real rich content is treated as rich text, not Markdown. Markdown that is only wrapped in clipboard tags such as `<meta>`, `<span>`, `<pre>`, or `<div>` is unwrapped and converted.

Paste conversion applies to clipboard paste only. It does not affect `insertContent` or `insertContentAt`. Raw HTML blocks in pasted Markdown follow the `allowHtml` option.

See [Copy and Paste](./copy-and-paste.md) for the rest of the paste flow.

## Import and export in an application

The demo wires these methods to a toolbar:

- **Export**: it calls `editor.getMarkdown()` and downloads the string as a `document.md` file with the `text/markdown` type.
- **Import**: a dialog accepts pasted Markdown or a `.md`, `.markdown`, or `.txt` file, then calls `editor.setMarkdown()`. If the call fails, the dialog shows an error and stays open.

```ts
function exportMarkdown(editor: HeadlessEditor, filename: string = 'document.md'): void {
    const blob = new Blob([editor.getMarkdown()], { type: 'text/markdown' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    URL.revokeObjectURL(link.href);
}
```
