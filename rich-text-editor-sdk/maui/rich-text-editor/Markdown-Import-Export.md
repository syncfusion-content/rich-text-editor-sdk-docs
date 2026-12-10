---
layout: post
title: Markdown import and export in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to import Markdown files, insert Markdown text, and export editor content to Markdown in the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
keywords: maui rich text editor markdown, maui rte import markdown, maui rte export markdown, insert markdown maui editor, md file maui rich text editor.
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Markdown import and export in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) converts between Markdown and rich text on the device. It does not use a conversion service, so these features work without network access.

## Toolbar items

Add `ImportMarkdown` and `ExportMarkdown` to `ToolbarItems`.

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

Both operations can be canceled from their `-ing` events. The arguments of the `-ed` events have `IsSuccessful`, `Error`, and `Message`.

* **MarkdownImporting** Type: `EventHandler<RichTextEditorImportingEventArgs>` Occurs after the user picks a file and before the content is loaded. Set `Cancel` to `true` to stop the import.
* **MarkdownImported** Type: `EventHandler<RichTextEditorImportedEventArgs>` Occurs after the file content is loaded into the editor.
* **MarkdownExporting** Type: `EventHandler<RichTextEditorExportingEventArgs>` Occurs before the stream is created. Set `Cancel` to `true` to stop the export.
* **MarkdownExported** Type: `EventHandler<RichTextEditorExportedEventArgs>` Occurs when the Markdown stream is ready. `Stream` is a `MemoryStream?` that holds the UTF-8 Markdown. Your app must dispose it.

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

* **InsertMarkdownAsync(string markdown)** Returns `Task`. Inserts the Markdown at the current cursor position.
* **InsertMarkdownAtAsync(int position, string markdown)** Returns `Task`. Inserts the Markdown at a 0-based document position.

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
