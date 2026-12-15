---
layout: post
title: Import and Export in React Modern Rich Text Editor | Syncfusion
description: Learn how to import Word, HTML and Markdown files and export content to Word, PDF, HTML and Markdown in the React Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Import and Export in React Modern Rich Text Editor

Load `importExportExtension`, which is also part of `standardExtension`, to import files into the editor and export its content.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

| Format | Import | Export | Needs a server |
| --- | --- | --- | --- |
| Microsoft Word | `ImportWord` | `ExportWord` | Yes |
| PDF | — | `ExportPDF` | Yes |
| HTML | `ImportHTML` | `ExportHTML` | No |
| Markdown | `ImportMarkdown` | `ExportMarkdown` | No |

The `Import` and `Export` items show all formats in one dropdown each.

## Add import and export toolbar items

Load `importExportExtension`, set the service URL of each conversion in `importExportSettings`, and add the `Import` and `Export` toolbar items. Word import and Word and PDF export need a server that converts the content, so the following sample uses placeholder URLs; replace them with your service endpoints.

```tsx
import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, importExportExtension, ImportExportSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const importExportSettings: ImportExportSettingsModel = {
    importWord: { serviceUrl: 'https://example.com/api/document/import' },
    exportWord: { serviceUrl: 'https://example.com/api/document/exportword', fileName: 'Report.docx' },
    exportPDF: { serviceUrl: 'https://example.com/api/document/exportpdf', fileName: 'Report.pdf' }
};

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'Import', 'Export'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, importExportExtension]}
            importExportSettings={importExportSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
```

## Import content from Microsoft Word

`ImportWord` uploads the selected Word file to `importExportSettings.importWord.serviceUrl`. The service converts it to HTML and the editor loads the result. Without a service URL, the editor shows a message that import is not configured.

## Import HTML and Markdown files

`ImportHTML` accepts `.html` and `.htm` files, and `ImportMarkdown` accepts `.md` files. The editor reads the file in the browser; no server is needed. Markdown import needs `markdownExtension`.

## Export content to Word and PDF

`ExportWord` and `ExportPDF` send the content to the service URL set in `exportWord` or `exportPDF`, and download the file the service returns.

## Export content to HTML and Markdown

`ExportHTML` downloads a complete HTML document and `ExportMarkdown` downloads a Markdown file. Both run in the browser.

## Configure export file names and styles

| Setting | Properties |
| --- | --- |
| `exportWord`, `exportPDF` | `serviceUrl`, `fileName` (`Sample.docx`, `Sample.pdf`), `stylesheets`, `inlineCss` |
| `exportHTML` | `fileName` (`Sample.html`), `stylesheets`, `inlineCss` |
| `exportMarkdown` | `fileName` (`Sample.md`) |

`stylesheets` is a list of CSS sources (CSS text, a local path or a CDN URL) written into the `style` attribute of each exported element, in order. `inlineCss` is applied after them. When `stylesheets` is `null`, the built-in content styles are used. The file extension is added to `fileName` when it is missing.

```tsx
import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, importExportExtension, ImportExportSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const importExportSettings: ImportExportSettingsModel = {
    exportHTML: {
        fileName: 'Article',
        stylesheets: ['https://example.com/css/article.css'],
        inlineCss: 'body { font-family: Georgia; }'
    }
};

const toolbarSettings: ToolbarSettingsModel = { items: ['ExportHTML'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, importExportExtension]}
            importExportSettings={importExportSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
```

## Export content programmatically

Call the export methods of `editor.ui.importExport` to export the content from code, for example from your own button.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`editorRef.current`) created earlier on this page.
editor.ui.importExport.exportPdf();
editor.ui.importExport.exportWord();
editor.ui.importExport.exportHtml();
editor.ui.importExport.exportMarkdown();
```

`editor.ui.importExport` is `undefined` when `importExportExtension` is not loaded.

## Add authentication headers to import and export requests

`wordImporting` fires while the Word file uploads; set `args.cancel` to `true` to stop it. `documentExporting` fires before the export request is sent; add headers with `args.currentRequest` and form fields with `args.customFormData`.

```tsx
import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, importExportExtension, ExportingEventArgs,
    ImportExportSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const importExportSettings: ImportExportSettingsModel = {
    exportPDF: { serviceUrl: 'https://example.com/api/document/exportpdf' }
};

const documentExporting = (args: ExportingEventArgs) => {
    args.currentRequest = [{ Authorization: 'Bearer YOUR_ACCESS_TOKEN' }];
    args.customFormData = [{ userId: 'u1' }];
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, importExportExtension]}
            importExportSettings={importExportSettings}
            documentExporting={documentExporting}
        />
    );
}

export default App;
```

## Cancel or change an import or export

Every import and export runs a command: `importWord`, `importHtml`, `importMarkdown`, `exportWord`, `exportPdf`, `exportHtml` or `exportMarkdown`. In `beforeCommandExecute` you can cancel it, or change the exported `html` (or `markdown`) and `fileName` in `args.value`.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/import-export-cancel-change-import-export/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/import-export-cancel-change-import-export/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/import-export-cancel-change-import-export" %}

## See also

* [Print](./tools/print)
* [Editor value](./editor-value)
* [Events](./events)
