---
layout: post
title: Word import and export in .NET MAUI Rich Text Editor | Syncfusion
description: Learn how to import Word (.docx) and export editor content from the .NET MAUI Rich Text Editor (SfRichTextEditor) control.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Word import and export in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) can import Microsoft Word (.docx) documents and export the editor content as a .docx file. Users start both operations from toolbar items, and your code can start them through methods and events.

N> The editor does not convert Word files itself. It sends the document or the editor HTML to a conversion service that you provide, so you must set the service URLs before either operation works. Use a service that you trust and control, because the full content is sent to it.

## Enable File Access Permission

On MacCatalyst devices, you need to enable file access for Word import and export operations by adding the required permission in the platform specific `Entitlements.plist` file located under Platforms → MacCatalyst → Entitlements.plist in your .NET MAUI project, as illustrated in the following code snippet.

{% tabs %}
{% highlight C# tabtitle="Entitlements.plist" %}

<key>com.apple.security.files.user-selected.read-write</key>
<true/>

{% endhighlight %}
{% endtabs %}

## Word settings

Set [WordSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_WordSettings) of type [RichTextEditorWordSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html) to configure the conversion service. The default value is `null`.

* **[ImportServiceUrl](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorWordSettings_ImportServiceUrl)** Type: `string?` Default: `null` Endpoint that receives the uploaded .docx file and returns HTML. Import fails when this value is empty.
* **[ExportServiceUrl](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorWordSettings_ExportServiceUrl)** Type: `string?` Default: `null` Endpoint that receives the editor HTML and returns the .docx bytes. Export fails when this value is empty.
* **[ExportStylesheet](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorWordSettings_ExportStylesheet)** Type: `string?` Default: `null` CSS text added after the default export styles in the HTML sent to the service.
* **[RequestTimeout](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorWordSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorWordSettings_RequestTimeout)** Type: `int` Default: `100` Timeout of each request, in seconds. A value of zero or less uses 100 seconds.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True" WordExported="OnWordExported">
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
richTextEditor.WordExported += OnWordExported;

{% endhighlight %}

{% endtabs %}

N> Populating `ToolbarItems` replaces the default toolbar items. See [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar) for details.

## Import

Use the `ImportWord` toolbar item, or call `ImportFromWordAsync`. The editor uploads the .docx file to `ImportServiceUrl` and inserts the returned HTML at the current selection.

* **[ImportFromWordAsync(string filePath, CancellationToken cancellationToken = default)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ImportFromWordAsync_System_String_System_Threading_CancellationToken_)** Returns `Task<bool>`. Returns `true` when the content was inserted. Returns `false` when the path is empty, the editor is read-only, another Word operation is running, the request is canceled, or an error occurs.
* **[WordImporting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_WordImporting)** Type: `EventHandler<RichTextEditorImportingEventArgs>` Occurs before an import starts. Set `Cancel` to `true` to stop it.
* **[WordImported](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_WordImported)** Type: `EventHandler<RichTextEditorImportedEventArgs>` Occurs after an import succeeds or fails. The arguments have `IsSuccessful`, `Error`, and `Message`.

{% tabs %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

bool imported = await richTextEditor.ImportFromWordAsync(filePath);

{% endhighlight %}

{% endtabs %}

## Export

Use the `ExportWord` toolbar item, or call `ExportToWordAsync`. The editor sends its HTML to `ExportServiceUrl` and raises `WordExported` with the .docx file. Your app saves or shares the file.

* **[ExportToWordAsync()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ExportToWordAsync)** Returns `Task`. Exports the current content and raises `WordExported`.
* **[WordExporting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_WordExporting)** Type: `EventHandler<RichTextEditorExportingEventArgs>` Occurs before an export starts. Set `Cancel` to `true` to stop it.
* **[WordExported](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_WordExported)** Type: `EventHandler<RichTextEditorExportedEventArgs>` Occurs after an export succeeds or fails. The arguments have `IsSuccessful`, `Error`, `Message`, and `Stream`. `Stream` is a `MemoryStream?` that holds the .docx file. It is `null` when the export fails, and your app must dispose it.

{% tabs %}

{% highlight c# %}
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
}

{% endhighlight %}

{% endtabs %}

## Cancel an operation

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
