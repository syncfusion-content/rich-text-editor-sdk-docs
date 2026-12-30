---
layout: post
title: PDF export in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to export editor content as PDF from the .NET MAUI Rich Text Editor (SfRichTextEditor) control.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
appliesto: UI Component Suite, Rich Text Editor SDK
---

# PDF export in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) can export its content as a PDF file. The editor sends the content as HTML to a conversion service and returns the PDF bytes to your app as a stream.

N> The editor does not create the PDF on the device. You must provide the service URL, and the full content is sent to that service. Use a service that you trust and control.

## Enable File Access Permission

On MacCatalyst devices, you need to enable file access for PDF export operations by adding the required permission in the platform specific `Entitlements.plist` file located under Platforms → MacCatalyst → Entitlements.plist in your .NET MAUI project, as illustrated in the following code snippet.

{% tabs %}
{% highlight C# tabtitle="Entitlements.plist" %}

<key>com.apple.security.files.user-selected.read-write</key>
<true/>

{% endhighlight %}
{% endtabs %}

## PDF export settings

Set [ExportPdfSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ExportPdfSettings) of type [RichTextEditorExportPdfSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorExportPdfSettings.html) to configure the service. PDF export does not use `WordSettings`.

* **[ServiceUrl](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorExportPdfSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorExportPdfSettings_ServiceUrl)** Type: `string?` Default: `null` Endpoint that converts HTML to PDF. When it is empty, the export raises `PdfExported` with `IsSuccessful` set to `false`. Use an `https` URL.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True" PdfExported="OnPdfExported">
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

## Export

Use the `ExportPdf` toolbar item, or call `ExportToPdf` from your own button.

* **[ExportToPdf()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ExportToPdf)** Returns `void`. Starts an export. Wait for `PdfExported` to know the result.
* **[PdfExporting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_PdfExporting)** Type: `EventHandler<RichTextEditorExportingEventArgs>` Occurs before the request is sent. Set `Cancel` to `true` to stop the export.
* **[PdfExported](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_PdfExported)** Type: `EventHandler<RichTextEditorExportedEventArgs>` Occurs after the export succeeds or fails. The arguments have `IsSuccessful`, `Error`, `Message`, and `Stream`. `Stream` is a `MemoryStream?` that holds the PDF. It is `null` when the export fails, and your app must dispose it.

The request times out after 10 seconds. This value is not configurable.

{% tabs %}

{% highlight xaml %}
<VerticalStackLayout>
    <Button Text="Export PDF" Clicked="OnExportClicked" />
    <richTextEditor:SfRichTextEditor x:Name="editor" PdfExported="OnPdfExported" />
</VerticalStackLayout>

{% endhighlight %}

{% highlight c# %}
private void OnExportClicked(object? sender, EventArgs e)
{
    editor.ExportToPdf();
}

{% endhighlight %}

{% endtabs %}

## Save or share the PDF

Handle `PdfExported` to save the stream. Pass the saved file to the MAUI `Share` API to share it.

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

    await Share.Default.RequestAsync(new ShareFileRequest
    {
        Title = "Share PDF",
        File = new ShareFile(path, "application/pdf")
    });
}

{% endhighlight %}

{% endtabs %}

## Cancel the export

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
