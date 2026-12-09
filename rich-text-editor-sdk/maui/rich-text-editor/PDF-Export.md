---
layout: post
title: PDF export in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to export content from the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control to a PDF file using a conversion service, and how to save or share the result.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
keywords: maui rich text editor pdf export, maui rte export to pdf, ExportPdfSettings maui, save pdf maui rich text editor, share pdf maui editor.
appliesto: UI Component Suite, Rich Text Editor SDK
---

# PDF export in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) can export its content as a PDF file. The editor does not create the PDF on the device. It sends the content as HTML to a conversion service that you provide, and it returns the PDF bytes to your app as a stream.

Typical scenarios:

* Letting users download or print a finished document.
* Sending an edited report by email or a messaging app as a PDF.
* Archiving formatted content in a fixed-layout format.

## Key features

* Export from the toolbar or from code.
* Receive the PDF as a `MemoryStream`, so your app chooses where to save or share it.
* Cancel an export before the request is sent.
* Receive success and failure notifications through one event.

## How it works

1. The user taps the **Export to PDF** toolbar item, or your code calls `ExportToPdf`.
2. The editor checks that `ExportPdfSettings.ServiceUrl` is set and is a valid absolute `http` or `https` URL.
3. The editor reads the current content as HTML and raises `PdfExporting`. If a handler sets `Cancel` to `true`, the export stops.
4. The editor wraps the HTML in an HTML page with default styles and sends it to the service as a JSON POST request. The body has the form `{ "html": "..." }`, and the request has the header `Accept: application/pdf`.
5. The service returns the PDF bytes.
6. The editor raises `PdfExported` on the UI thread. On success, `Stream` holds the PDF.

The conversion runs on your service. It is separate from the Word service. PDF export uses its own setting, `ExportPdfSettings`, and does not use `WordSettings`.

## Getting started

Add the namespace, set the service URL, and add the `ExportPdf` toolbar item.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True"
                                 PdfExported="OnPdfExported">
    <richTextEditor:SfRichTextEditor.ExportPdfSettings>
        <richTextEditor:RichTextEditorExportPdfSettings
            ServiceUrl="https://your-server.example.com/api/richtexteditor/exporttopdf" />
    </richTextEditor:SfRichTextEditor.ExportPdfSettings>
    <richTextEditor:SfRichTextEditor.ToolbarItems>
        <richTextEditor:RichTextToolbarItem Type="ExportPdf" />
    </richTextEditor:SfRichTextEditor.ToolbarItems>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    ExportPdfSettings = new RichTextEditorExportPdfSettings
    {
        ServiceUrl = "https://your-server.example.com/api/richtexteditor/exporttopdf"
    }
};

richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.ExportPdf });
richTextEditor.PdfExported += OnPdfExported;

{% endhighlight %}

{% endtabs %}

N> Populating `ToolbarItems` replaces the default toolbar items. See [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar) for details.

The export button only produces the stream. You must handle `PdfExported` to save or share it, as shown in [Examples](#examples).

## Configure PDF export

### Step 1: Provide the conversion service

Host an HTTP endpoint that accepts a JSON POST body with an `html` string and responds with the bytes of a PDF file. An empty response body is reported as a failure.

N> The editor sends the full content to this service. Use a service that you trust and control, and do not use a public demo endpoint for real user content.

### Step 2: Set the service URL

Set [ServiceUrl](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorExportPdfSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorExportPdfSettings_ServiceUrl) on [ExportPdfSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ExportPdfSettings). Use an `https` URL. The editor also accepts `http`, but that sends the content unencrypted, so use it only for local testing.

### Step 3: Add the toolbar item or call the method

Add `ExportPdf` to `ToolbarItems`, or call `ExportToPdf()` from your own button.

### Step 4: Handle the result

Subscribe to `PdfExported`. Check `IsSuccessful`, then save or share `Stream`.

## API reference

### RichTextEditorExportPdfSettings

| Property | Type | Default | Description |
|---|---|---|---|
| [ServiceUrl](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorExportPdfSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorExportPdfSettings_ServiceUrl) | `string?` | `null` | Endpoint that converts HTML to PDF. The value is required. When it is empty, the export raises `PdfExported` with `IsSuccessful` set to `false` and the message `ServiceUrl is not configured.` |

### SfRichTextEditor members

| Member | Type | Description |
|---|---|---|
| [ExportPdfSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ExportPdfSettings) | `RichTextEditorExportPdfSettings` property | PDF export settings. The default is a new settings object with no `ServiceUrl`. |
| `ExportToPdf()` | `void` method | Starts an export. The method does not return a task, so wait for `PdfExported` to know the result. It does nothing if the editor is not yet initialized or is disposed. |
| [PdfExporting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_PdfExporting) | `EventHandler<RichTextEditorExportingEventArgs>` | Occurs before the request is sent. Set `Cancel` to `true` to stop the export. |
| [PdfExported](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_PdfExported) | `EventHandler<RichTextEditorExportedEventArgs>` | Occurs after the export succeeds or fails. |

### Event arguments

| Class | Member | Type | Description |
|---|---|---|---|
| `RichTextEditorExportingEventArgs` | `Cancel` | `bool` | Set to `true` to cancel the export. |
| `RichTextEditorExportedEventArgs` | `IsSuccessful` | `bool` | `true` when the PDF was received. |
| | `Stream` | `MemoryStream?` | The PDF, positioned at the start. It is `null` when the export fails. Your app must dispose it. |
| | `Message` | `string?` | The failure reason. For an HTTP error, this is the reason phrase of the response, for example `Not Found`. |
| | `Error` | `Exception?` | The exception, if one occurred. |

### Toolbar option

| `RichTextToolbarOptions` value | Description |
|---|---|
| `ExportPdf` | Exports the editor content to PDF with the configured service URL. |

## Examples

### Save the PDF to the app data folder

{% tabs %}

{% highlight c# %}
private async void OnPdfExported(object? sender, RichTextEditorExportedEventArgs e)
{
    if (!e.IsSuccessful || e.Stream == null)
    {
        await DisplayAlert("Export failed", e.Message ?? "The PDF could not be created.", "OK");
        return;
    }

    string path = Path.Combine(FileSystem.AppDataDirectory, "RichTextEditor.pdf");

    using (e.Stream)
    {
        await File.WriteAllBytesAsync(path, e.Stream.ToArray());
    }

    await DisplayAlert("Export completed", $"Saved to {path}", "OK");
}

{% endhighlight %}

{% endtabs %}

### Share the PDF

Save the file first, then pass it to the MAUI `Share` API.

{% tabs %}

{% highlight c# %}
private async void OnPdfExported(object? sender, RichTextEditorExportedEventArgs e)
{
    if (!e.IsSuccessful || e.Stream == null)
    {
        return;
    }

    string path = Path.Combine(FileSystem.AppDataDirectory, "RichTextEditor.pdf");

    using (e.Stream)
    {
        await File.WriteAllBytesAsync(path, e.Stream.ToArray());
    }

    await Share.Default.RequestAsync(new ShareFileRequest
    {
        Title = "Share PDF",
        File = new ShareFile(path, "application/pdf")
    });
}

{% endhighlight %}

{% endtabs %}

### Cancel the export

{% tabs %}

{% highlight xaml %}
<richTextEditor:SfRichTextEditor PdfExporting="OnPdfExporting" />

{% endhighlight %}

{% highlight c# %}
private void OnPdfExporting(object? sender, RichTextEditorExportingEventArgs e)
{
    e.Cancel = !UserHasExportPermission;
}

{% endhighlight %}

{% endtabs %}

### Start an export from a custom button

{% tabs %}

{% highlight xaml %}
<VerticalStackLayout>
    <Button Text="Export PDF" Clicked="OnExportClicked" />
    <richTextEditor:SfRichTextEditor x:Name="editor" PdfExported="OnPdfExported">
        <richTextEditor:SfRichTextEditor.ExportPdfSettings>
            <richTextEditor:RichTextEditorExportPdfSettings
                ServiceUrl="https://your-server.example.com/api/richtexteditor/exporttopdf" />
        </richTextEditor:SfRichTextEditor.ExportPdfSettings>
    </richTextEditor:SfRichTextEditor>
</VerticalStackLayout>

{% endhighlight %}

{% highlight c# %}
private void OnExportClicked(object? sender, EventArgs e)
{
    editor.ExportToPdf();
}

{% endhighlight %}

{% endtabs %}

## Output customization

The editor adds a fixed default stylesheet to the HTML before it sends the HTML. The stylesheet sets the body font to Segoe UI, Roboto, Helvetica, or Arial at 14 px with a line height of 1.5 and 16 px padding. It also sets heading sizes, list indentation, table borders, block quote and code block styles, and limits images to the page width. There is no public property to replace this stylesheet or to set the page size or margins. The service controls the final page layout.

Formatting that the user applies in the editor, such as bold, colors, and alignment, is part of the HTML and is sent to the service.

## Expected output

After the user taps **Export to PDF** and the service responds, `PdfExported` runs and your handler receives the PDF stream. In the examples above, the file is saved as `RichTextEditor.pdf`, and the share sheet opens when you use the share example.

![.NET MAUI Rich Text Editor PDF export](images/richtexteditor-pdf-export.png)

## Behavior and limitations

* **Service dependency.** PDF creation needs network access to your service. The editor does not create PDFs locally.
* **Supported elements.** The editor sends the HTML of the document. The service decides how each element, such as tables, images, and code blocks, appears in the PDF.
* **Timeout.** The request is canceled after 10 seconds. A timeout raises `PdfExported` with `IsSuccessful` set to `false` and the message `The export request timed out or was cancelled.` This value is not configurable.
* **One export at a time.** A new export request is ignored while another one runs.
* **Read-only editor.** PDF export does not check `ReadOnly`, so it works in a read-only editor.
* **Callbacks on the UI thread.** `PdfExporting` and `PdfExported` run on the main thread.
* **Platforms.** The export code has no platform-specific conditions. It runs on Windows, Android, iOS, and Mac Catalyst.

## Best practices

* Host the conversion service yourself, use `https`, and require authentication on it, because the full content is sent over the network.
* Always check `IsSuccessful` and dispose `Stream` after you save it.
* Use `FileSystem.AppDataDirectory` for temporary files, and delete them after sharing if you do not need them.
* Keep the service response fast. The request fails after 10 seconds.

## Related features

* [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar)
* [Word import and export](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/word-import-export)
* [Markdown import and export](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/markdown-import-export)
