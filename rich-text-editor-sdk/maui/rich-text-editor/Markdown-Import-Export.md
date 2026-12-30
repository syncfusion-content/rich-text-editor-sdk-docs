---
layout: post
title: Markdown import and export in .NET MAUI Rich Text Editor | Syncfusion
description: Learn how to import Markdown and export editor content to Markdown in the .NET MAUI Rich Text Editor (SfRichTextEditor).
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Markdown import and export in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) converts between Markdown and rich text on the device. It does not use a conversion service, so these features work without network access.

## Enable File Access Permission

On MacCatalyst devices, you need to enable file access for Markdown import and export operations by adding the required permission in the platform specific `Entitlements.plist` file located under Platforms → MacCatalyst → Entitlements.plist in your .NET MAUI project, as illustrated in the following code snippet.

{% tabs %}
{% highlight C# tabtitle="Entitlements.plist" %}

<key>com.apple.security.files.user-selected.read-write</key>
<true/>

{% endhighlight %}
{% endtabs %}

## Toolbar items

Add `ImportMarkdown` and `ExportMarkdown` to [ToolbarItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToolbarItems).

* **ImportMarkdown** Opens a file picker and loads the selected Markdown file. The file replaces the whole editor content.
* **ExportMarkdown** Exports the editor content to Markdown and raises `MarkdownExported` with a UTF-8 stream. Your app saves the stream.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True"
                                 MarkdownExported="OnMarkdownExported">
    <richTextEditor:SfRichTextEditor.ToolbarItems>
        <richTextEditor:RichTextToolbarItem Type="ImportMarkdown" />
        <richTextEditor:RichTextToolbarItem Type="ExportMarkdown" />
    </richTextEditor:SfRichTextEditor.ToolbarItems>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true
};

richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.ImportMarkdown });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.ExportMarkdown });
richTextEditor.MarkdownExported += OnMarkdownExported;

{% endhighlight %}

{% endtabs %}

N> Populating `ToolbarItems` replaces the default toolbar items. See [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar) for details.

## Import and export events

Both operations can be canceled from their pre-operation events. The arguments of the completion events provide `IsSuccessful`, `Error`, and `Message`.

* **[MarkdownImporting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MarkdownImporting)** Type: `EventHandler<RichTextEditorImportingEventArgs>` Occurs after the user selects a file and before the editor loads the content. Set `Cancel` to `true` to stop the import operation.
* **[MarkdownImported](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MarkdownImported)** Type: `EventHandler<RichTextEditorImportedEventArgs>` Occurs when the editor finishes loading the file content.
* **[MarkdownExporting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MarkdownExporting)** Type: `EventHandler<RichTextEditorExportingEventArgs>` Occurs before the editor creates the Markdown stream. Set `Cancel` to `true` to stop the export operation.
* **[MarkdownExported](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MarkdownExported)** Type: `EventHandler<RichTextEditorExportedEventArgs>` Occurs when the Markdown stream becomes available. `Stream` is a `MemoryStream?` that contains the UTF-8 Markdown content. Your application must dispose of the stream.

{% tabs %}

{% highlight c# %}
private async void OnMarkdownExported(object? sender, RichTextEditorExportedEventArgs e)
{
    if (!e.IsSuccessful || e.Stream == null)
    {
        await DisplayAlert("Export failed", e.Message ?? "The Markdown could not be exported.", "OK");
        return;
    }

    string path = Path.Combine(FileSystem.AppDataDirectory, "RichTextEditor.md");

    using (e.Stream)
    {
        await File.WriteAllBytesAsync(path, e.Stream.ToArray());
    }
}

{% endhighlight %}

{% endtabs %}

## Insert Markdown

Insert a Markdown string from code. These methods insert content and keep the existing content. They do nothing if the editor is not yet initialized.

* **[InsertMarkdownAsync(string markdown)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_InsertMarkdownAsync_System_String_)** Returns `Task`. Inserts the Markdown at the current cursor position.
* **[InsertMarkdownAtAsync(int position, string markdown)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_InsertMarkdownAtAsync_System_Int32_System_String_)** Returns `Task`. Inserts the Markdown at a 0-based document position.

{% tabs %}

{% highlight c# %}
await editor.InsertMarkdownAsync("## Release notes\n\n- Added **Markdown** support");

await editor.InsertMarkdownAtAsync(0, "# Title\n\n");

{% endhighlight %}

{% endtabs %}

## Cancel an import

{% tabs %}

{% highlight xaml %}
<richTextEditor:SfRichTextEditor MarkdownImporting="OnMarkdownImporting" />

{% endhighlight %}

{% highlight c# %}
private void OnMarkdownImporting(object? sender, RichTextEditorImportingEventArgs e)
{
    e.Cancel = !CanReplaceContent;
}

{% endhighlight %}

{% endtabs %}

N> Formatting that has no Markdown syntax, such as underline, text color, highlight color, font family, font size, alignment, and line height, is not written on export.
