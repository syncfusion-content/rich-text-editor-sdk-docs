---
layout: post
title: Import and Export in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to import Word, HTML and Markdown files and export content to Word, PDF, HTML and Markdown in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Import and Export in ASP.NET Core Modern Rich Text Editor

Load `EditorExtension.ImportExport`, which is also part of `EditorExtension.Standard`, to import files into the editor and export its content.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

| Format | Import | Export | Needs a server |
| --- | --- | --- | --- |
| Microsoft Word | `ImportWord` | `ExportWord` | Yes |
| PDF | — | `ExportPDF` | Yes |
| HTML | `ImportHTML` | `ExportHTML` | No |
| Markdown | `ImportMarkdown` | `ExportMarkdown` | No |

The `Import` and `Export` items show all formats in one dropdown each.

## Add import and export toolbar items

Load `EditorExtension.ImportExport`, set the service URL of each conversion in [ImportExportSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImportExportSettingsBuilder.html), and add the `Import` and `Export` toolbar items. Word import and Word and PDF export need a server that converts the content, so the following sample uses placeholder URLs; replace them with your service endpoints.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Basic, EditorExtension.ImportExport })">
    <e-richtexteditorui-importexportsettings importWord="@(new { serviceUrl = "https://example.com/api/document/import" })" exportWord="@(new {
        serviceUrl = "https://example.com/api/document/exportword",
        fileName = "Report.docx"
    })" exportPDF="@(new { serviceUrl = "https://example.com/api/document/exportpdf", fileName = "Report.pdf" })"></e-richtexteditorui-importexportsettings>
    <e-richtexteditorui-toolbarsettings items="@(new string[] { "Bold", "Italic", "|", "Import", "Export" })"></e-richtexteditorui-toolbarsettings>
</ejs-richtexteditorui>
```

## Import content from Microsoft Word

`ImportWord` uploads the selected Word file to `ImportExportSettings.ImportWord.serviceUrl`. The service converts it to HTML and the editor loads the result. Without a service URL, the editor shows a message that import is not configured.

## Import HTML and Markdown files

`ImportHTML` accepts `.html` and `.htm` files, and `ImportMarkdown` accepts `.md` files. The editor reads the file in the browser; no server is needed. Markdown import needs `EditorExtension.Markdown`.

## Export content to Word and PDF

`ExportWord` and `ExportPDF` send the content to the service URL set in `ExportWord` or `ExportPDF`, and download the file the service returns.

## Export content to HTML and Markdown

`ExportHTML` downloads a complete HTML document and `ExportMarkdown` downloads a Markdown file. Both run in the browser.

## Configure export file names and styles

| Setting | Properties |
| --- | --- |
| `ExportWord`, `ExportPDF` | `serviceUrl`, `fileName` (`Sample.docx`, `Sample.pdf`), `stylesheets`, `inlineCss` |
| `ExportHTML` | `fileName` (`Sample.html`), `stylesheets`, `inlineCss` |
| `ExportMarkdown` | `fileName` (`Sample.md`) |

`stylesheets` is a list of CSS sources (CSS text, a local path or a CDN URL) written into the `style` attribute of each exported element, in order. `inlineCss` is applied after them. When `stylesheets` is `null`, the built-in content styles are used. The file extension is added to `fileName` when it is missing.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Basic, EditorExtension.ImportExport })">
    <e-richtexteditorui-importexportsettings exportHTML="@(new {
        fileName = "Article",
        stylesheets = new string[] { "https://example.com/css/article.css" },
        inlineCss = "body { font-family: Georgia; }"
    })"></e-richtexteditorui-importexportsettings>
    <e-richtexteditorui-toolbarsettings items="@(new string[] { "ExportHTML" })"></e-richtexteditorui-toolbarsettings>
</ejs-richtexteditorui>
```

## Export content programmatically

Call the export methods of `editor.ui.importExport` to export the content from code, for example from your own button.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.ui.importExport.exportPdf();
editor.ui.importExport.exportWord();
editor.ui.importExport.exportHtml();
editor.ui.importExport.exportMarkdown();
```

`editor.ui.importExport` is `undefined` when `EditorExtension.ImportExport` is not loaded.

## Add authentication headers to import and export requests

[WordImporting](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_WordImporting) fires while the Word file uploads; set `args.cancel` to `true` to stop it. [DocumentExporting](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_DocumentExporting) fires before the export request is sent; add headers with `args.currentRequest` and form fields with `args.customFormData`.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Basic, EditorExtension.ImportExport })"
    documentExporting="onDocumentExporting">
    <e-richtexteditorui-importexportsettings exportPDF="@(new { serviceUrl = "https://example.com/api/document/exportpdf" })"></e-richtexteditorui-importexportsettings>
</ejs-richtexteditorui>

<script>
    function onDocumentExporting(args) {
        args.currentRequest = [{ Authorization: 'Bearer YOUR_ACCESS_TOKEN' }];
        args.customFormData = [{ userId: 'u1' }];
    }
</script>
```

## Cancel or change an import or export

Every import and export runs a command: `ImportWord`, `importHtml`, `importMarkdown`, `ExportWord`, `exportPdf`, `exportHtml` or `ExportMarkdown`. In `BeforeCommandExecute` you can cancel it, or change the exported `html` (or `markdown`) and `fileName` in `args.value`.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/import-export-cancel-change-import-export/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/import-export-cancel-change-import-export/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Print](./tools/print)
* [Editor value](./editor-value)
* [Events](./events)
