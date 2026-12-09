---
layout: post
title: Word import and export in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to import Word (.docx) documents into and export editor content from the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control using a conversion service.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
keywords: maui rich text editor word import, maui rte export to docx, maui rte word settings, import docx maui editor, export word document maui rich text editor.
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Word import and export in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) can import Microsoft Word (.docx) documents into the editor and export the editor content as a .docx file. Users start both operations from toolbar items, and your code can start them through public methods and events.

The editor does not convert Word files itself. It sends the document or the editor HTML to a conversion service that you host or provide, and it uses the response. You must supply the service endpoints before either operation works.

Typical scenarios:

* Opening a report written in Word so the user can edit it in the app.
* Letting users download their edited content as a .docx file.
* Moving content between a Word-based workflow and a mobile or desktop app.

## Key features

* Import a .docx file from the toolbar or by file path.
* Export the editor content to a .docx file and receive it as a stream.
* Cancel an import or export before it starts.
* Receive success and failure notifications through events.
* Set the request timeout and add a custom stylesheet to the exported document.

## How it works

Import and export are request and response operations between the app and the conversion service.

**Import**

1. The user taps the **Import Word** toolbar item, or your code calls `ImportFromWordAsync`.
2. The editor reads the .docx file and uploads it to `ImportServiceUrl` as a `multipart/form-data` POST request. The file part is named `UploadFiles`.
3. The service returns HTML. The response can be a JSON object that has an `html` or `content` string, or a body that is plain HTML.
4. The editor inserts the HTML at the current selection. The rest of the document is not changed.

**Export**

1. The user taps the **Export Word** toolbar item, or your code calls `ExportToWordAsync`.
2. The editor wraps its HTML in a basic HTML document, adds default styles and the optional `ExportStylesheet`, and sends it to `ExportServiceUrl` as a JSON POST request. The body has the form `{ "html": "..." }`.
3. The service returns the bytes of the .docx file.
4. The editor raises `WordExported` with the file in `Stream`. Your app decides where to save or share the file.

## Getting started

Add the namespace and set `WordSettings` with your service URLs. The settings object is `null` by default, so you must create it.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.WordSettings>
        <richTextEditor:RichTextEditorWordSettings
            ImportServiceUrl="https://your-server.example.com/api/richtexteditor/importfromword"
            ExportServiceUrl="https://your-server.example.com/api/richtexteditor/exporttodocx" />
    </richTextEditor:SfRichTextEditor.WordSettings>
    <richTextEditor:SfRichTextEditor.ToolbarItems>
        <richTextEditor:RichTextToolbarItem Type="ImportWord" />
        <richTextEditor:RichTextToolbarItem Type="ExportWord" />
    </richTextEditor:SfRichTextEditor.ToolbarItems>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    WordSettings = new RichTextEditorWordSettings
    {
        ImportServiceUrl = "https://your-server.example.com/api/richtexteditor/importfromword",
        ExportServiceUrl = "https://your-server.example.com/api/richtexteditor/exporttodocx"
    }
};

richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.ImportWord });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.ExportWord });

{% endhighlight %}

{% endtabs %}

N> Populating `ToolbarItems` replaces the default toolbar items. See [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar) for details.

With this setup, the export button raises `WordExported`. Handle the event to save the file, as shown in the [full example](#full-example).

## Configure Word import and export

### Step 1: Provide the conversion service

The service must accept and return the formats described in [How it works](#how-it-works). The editor follows the wire format of the Syncfusion® EJ2 Rich Text Editor import and export extension. Use a service that implements this contract, such as one you host yourself.

N> The editor sends the full document content to the service. Use a service that you trust and control, and do not use a public demo endpoint for real user documents.

### Step 2: Set the service URLs

Set [ImportServiceUrl](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorWordSettings_ImportServiceUrl) and [ExportServiceUrl](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorWordSettings_ExportServiceUrl) to absolute `https` or `http` URLs. The editor rejects other schemes and relative URLs. Use `https` so the document is encrypted in transit.

The editor reads the settings on every operation, so a change at runtime applies to the next import or export.

### Step 3: Add the toolbar items

Add `ImportWord` and `ExportWord` to `ToolbarItems`, as in the example above. If you do not use the toolbar, call the methods described in the [API reference](#api-reference).

### Step 4: Handle the results

Subscribe to `WordImported` to detect failures, and to `WordExported` to receive the generated file. A failure does not throw to your code. It raises the event with `IsSuccessful` set to `false`.

## API reference

### RichTextEditorWordSettings

[RichTextEditorWordSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html) configures the conversion service.

| Property | Type | Default | Description |
|---|---|---|---|
| [ImportServiceUrl](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorWordSettings_ImportServiceUrl) | `string?` | `null` | Endpoint that receives the uploaded .docx file and returns HTML. Import stops with a failure event when this value is empty. |
| [ExportServiceUrl](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorWordSettings_ExportServiceUrl) | `string?` | `null` | Endpoint that receives the editor HTML and returns the .docx bytes. Export stops with a failure event when this value is empty. |
| [ExportStylesheet](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorWordSettings_ExportStylesheet) | `string?` | `null` | CSS text added after the default export styles in the HTML that is sent to the service. |
| [RequestTimeout](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorWordSettings_RequestTimeout) | `int` | `100` | Timeout of each request, in seconds. A value of zero or less uses 100 seconds. |

### SfRichTextEditor members

| Member | Type | Description |
|---|---|---|
| [WordSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_WordSettings) | `RichTextEditorWordSettings` property | Word service configuration. The default value is `null`. |
| `ImportFromWordAsync(string filePath, CancellationToken cancellationToken = default)` | `Task<bool>` method | Reads the .docx file at `filePath`, uploads it, and inserts the converted HTML at the current selection. Returns `true` when the content was inserted. Returns `false` when the path is empty, the editor is read-only, another Word operation is running, the request is canceled, or an error occurs. |
| `ExportToWordAsync()` | `Task` method | Exports the current content and raises `WordExported`. |
| [WordImporting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_WordImporting) | `EventHandler<RichTextEditorImportingEventArgs>` | Occurs before an import starts. Set `Cancel` to `true` to stop it. |
| [WordImported](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_WordImported) | `EventHandler<RichTextEditorImportedEventArgs>` | Occurs after an import succeeds or fails. |
| [WordExporting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_WordExporting) | `EventHandler<RichTextEditorExportingEventArgs>` | Occurs before an export starts. Set `Cancel` to `true` to stop it. |
| [WordExported](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_WordExported) | `EventHandler<RichTextEditorExportedEventArgs>` | Occurs after an export succeeds or fails. |

### Event arguments

| Class | Member | Type | Description |
|---|---|---|---|
| `RichTextEditorImportingEventArgs` | `Cancel` | `bool` | Set to `true` to cancel the import. |
| `RichTextEditorImportedEventArgs` | `IsSuccessful` | `bool` | `true` when the import completed. |
| | `Error` | `Exception?` | The exception, if one occurred. |
| | `Message` | `string?` | A message that describes the failure. |
| `RichTextEditorExportingEventArgs` | `Cancel` | `bool` | Set to `true` to cancel the export. |
| `RichTextEditorExportedEventArgs` | `IsSuccessful` | `bool` | `true` when the export completed. |
| | `Error` | `Exception?` | The exception, if one occurred. |
| | `Message` | `string?` | A message that describes the failure. |
| | `Stream` | `MemoryStream?` | The .docx file, positioned at the start. It is `null` when the export fails. Your app must dispose it. |

### Toolbar options

| `RichTextToolbarOptions` value | Description |
|---|---|
| `ImportWord` | Opens a file picker for a .docx file and imports the selected file. |
| `ExportWord` | Exports the current content to a .docx file. |

The file picker uses the `.docx` extension on Windows. On Android it uses the `application/vnd.openxmlformats-officedocument.wordprocessingml.document` content type. On iOS and Mac Catalyst it uses the `org.openxmlformats.wordprocessingml.document` type identifier.

## Examples

### Import a file by path

Call `ImportFromWordAsync` with the path of a .docx file that your app can read.

{% tabs %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

bool imported = await richTextEditor.ImportFromWordAsync(filePath);
if (!imported)
{
    // The WordImported event carries the reason when the import fails.
}

{% endhighlight %}

{% endtabs %}

### Cancel an operation

Set `Cancel` in the `WordImporting` or `WordExporting` handler to stop the operation before any request is sent.

{% tabs %}

{% highlight xaml %}
<richTextEditor:SfRichTextEditor WordImporting="OnWordImporting"
                                 WordExporting="OnWordExporting" />

{% endhighlight %}

{% highlight c# %}
private void OnWordImporting(object? sender, RichTextEditorImportingEventArgs e)
{
    e.Cancel = !IsImportAllowed();
}

private void OnWordExporting(object? sender, RichTextEditorExportingEventArgs e)
{
    e.Cancel = string.IsNullOrWhiteSpace(CurrentUser);
}

{% endhighlight %}

{% endtabs %}

### Apply a stylesheet to the exported file

`ExportStylesheet` adds CSS to the HTML that the service converts.

{% tabs %}

{% highlight c# %}
richTextEditor.WordSettings = new RichTextEditorWordSettings
{
    ImportServiceUrl = "https://your-server.example.com/api/richtexteditor/importfromword",
    ExportServiceUrl = "https://your-server.example.com/api/richtexteditor/exporttodocx",
    ExportStylesheet = "body { font-family: 'Times New Roman'; font-size: 12pt; }",
    RequestTimeout = 60
};

{% endhighlight %}

{% endtabs %}

### Full example

The following page lets the user import and export Word files. The `WordExported` handler saves the stream to the app data folder and opens the share sheet.

{% tabs %}

{% highlight xaml %}
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui"
             xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"
             x:Class="WordSample.MainPage">

    <richTextEditor:SfRichTextEditor ShowToolbar="True"
                                     WordImported="OnWordImported"
                                     WordExported="OnWordExported">
        <richTextEditor:SfRichTextEditor.WordSettings>
            <richTextEditor:RichTextEditorWordSettings
                ImportServiceUrl="https://your-server.example.com/api/richtexteditor/importfromword"
                ExportServiceUrl="https://your-server.example.com/api/richtexteditor/exporttodocx"
                RequestTimeout="60" />
        </richTextEditor:SfRichTextEditor.WordSettings>
        <richTextEditor:SfRichTextEditor.ToolbarItems>
            <richTextEditor:RichTextToolbarItem Type="Undo" />
            <richTextEditor:RichTextToolbarItem Type="Redo" />
            <richTextEditor:RichTextToolbarItem Type="Separator" />
            <richTextEditor:RichTextToolbarItem Type="Bold" />
            <richTextEditor:RichTextToolbarItem Type="Italic" />
            <richTextEditor:RichTextToolbarItem Type="Underline" />
            <richTextEditor:RichTextToolbarItem Type="Separator" />
            <richTextEditor:RichTextToolbarItem Type="ImportWord" />
            <richTextEditor:RichTextToolbarItem Type="ExportWord" />
        </richTextEditor:SfRichTextEditor.ToolbarItems>
    </richTextEditor:SfRichTextEditor>
</ContentPage>

{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

namespace WordSample;

public partial class MainPage : ContentPage
{
    public MainPage()
    {
        InitializeComponent();
    }

    private async void OnWordImported(object? sender, RichTextEditorImportedEventArgs e)
    {
        if (!e.IsSuccessful)
        {
            await DisplayAlert("Import failed", e.Message ?? "The document could not be imported.", "OK");
        }
    }

    private async void OnWordExported(object? sender, RichTextEditorExportedEventArgs e)
    {
        if (!e.IsSuccessful || e.Stream == null)
        {
            await DisplayAlert("Export failed", e.Message ?? "The document could not be exported.", "OK");
            return;
        }

        string path = Path.Combine(FileSystem.AppDataDirectory, "RichTextEditor.docx");

        using (e.Stream)
        {
            await File.WriteAllBytesAsync(path, e.Stream.ToArray());
        }

        await Share.Default.RequestAsync(new ShareFileRequest
        {
            Title = "Share Word document",
            File = new ShareFile(path)
        });
    }
}

{% endhighlight %}

{% endtabs %}

## Expected output

When the user taps **Import Word**, the system file picker opens and shows .docx files. After the user selects a file and the service responds, the converted content appears at the cursor position. When the user taps **Export Word**, the editor sends the content to the service and then raises `WordExported`. In the full example, the share sheet then opens with the generated .docx file.

![.NET MAUI Rich Text Editor Word import and export toolbar items](images/richtexteditor-word-import-export.png)

## Behavior and limitations

* **Service dependency.** Import and export require network access to your service. Without a configured URL, the operation stops and raises the `Imported` or `Exported` event with `IsSuccessful` set to `false`. No request is sent.
* **Formatting and supported elements.** The service decides which Word and HTML elements survive the conversion. The editor sends and inserts HTML without changing it. Check the output of your service for the elements that you need, such as tables, images, lists, and styles.
* **Import inserts content.** The converted HTML is inserted at the current selection. It does not replace the document.
* **Read-only editor.** When `ReadOnly` is `true`, import and export do nothing and raise no event.
* **One operation at a time.** A new import or export is ignored while another Word operation is running.
* **Canceled requests.** A request that is canceled through the cancellation token raises no event. The `WordExported` and `WordImported` events report only completed or failed operations.
* **Export returns a stream.** The editor does not save or share the exported file. Your handler must save it.
* **Redirects.** The editor follows up to five redirects and keeps the POST method and body. It stops and reports a failure if a redirect points to a different host.
* **Error responses.** A non-success HTTP status raises a failure event. The `Error` property holds the exception and its message includes the status code and the response body.
* **Platforms.** Both features run on Windows, Android, iOS, and Mac Catalyst. The file picker filters use the platform-specific types listed in [Toolbar options](#toolbar-options).

## Best practices

* Host the conversion service yourself, use `https`, and require authentication on it, because the editor content and uploaded files leave the device.
* Do not put secrets in the service URL.
* Keep `RequestTimeout` long enough for large documents, and show a progress indicator in your UI while a request runs.
* Always check `IsSuccessful` and dispose `Stream` after you save it.
* Test round trips with your own documents. Features that the service does not convert are lost.

## Related features

* [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar)
* [PDF export](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/pdf-export)
* [Markdown import and export](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/markdown-import-export)
