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

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) converts between Markdown and rich text on the device. It does not use a conversion service, so Markdown features work without network access.

Typical scenarios:

* Opening a README or note stored as a .md file for visual editing.
* Saving rich text as Markdown for a repository or a static site.
* Inserting Markdown from another source, such as an AI response, at the cursor.

## Key features

* Import a .md file from the toolbar. The file replaces the editor content.
* Export the editor content to Markdown and receive it as a UTF-8 stream.
* Insert a Markdown string at the cursor or at a document position from code.
* Cancel an import or export from an event handler.

## How it works

**Import from the toolbar**

1. The user taps the **Import Markdown** toolbar item.
2. The system file picker opens and shows Markdown and text files.
3. The editor reads the selected file as text and raises `MarkdownImporting`. If a handler sets `Cancel` to `true`, the import stops.
4. The editor parses the Markdown and replaces the whole content with the result.
5. The editor raises `MarkdownImported`.

**Export from the toolbar**

1. The user taps the **Export Markdown** toolbar item.
2. The editor converts the current content to Markdown and cleans the text, for example by removing extra blank lines.
3. The editor raises `MarkdownExporting`. If a handler sets `Cancel` to `true`, the export stops.
4. The editor raises `MarkdownExported` with the Markdown as a UTF-8 stream, without a byte order mark. Your app saves the stream.

## Getting started

Add the namespace and the toolbar items, and handle `MarkdownExported` to save the file.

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

## Configure Markdown import and export

1. Add `ImportMarkdown` and `ExportMarkdown` to `ToolbarItems`.
2. Subscribe to `MarkdownExported` and save the stream. The editor does not write the file.
3. Optionally subscribe to `MarkdownImporting` and `MarkdownExporting` to cancel an operation.
4. Optionally subscribe to `MarkdownImported` to update your UI after an import.

There are no settings objects for Markdown. The behavior is fixed.

## API reference

### SfRichTextEditor members

| Member | Type | Description |
|---|---|---|
| `InsertMarkdownAsync(string markdown)` | `Task` method | Inserts a Markdown fragment at the current cursor position. Does nothing if the editor is not yet initialized. |
| `InsertMarkdownAtAsync(int position, string markdown)` | `Task` method | Inserts a Markdown fragment at a 0-based document position. Does nothing if the editor is not yet initialized. |
| [MarkdownImporting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MarkdownImporting) | `EventHandler<RichTextEditorImportingEventArgs>` | Occurs after the user picks a file and the editor reads it, and before the content is loaded. Set `Cancel` to `true` to stop the import. |
| [MarkdownImported](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MarkdownImported) | `EventHandler<RichTextEditorImportedEventArgs>` | Occurs after the file content is loaded into the editor. |
| [MarkdownExporting](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MarkdownExporting) | `EventHandler<RichTextEditorExportingEventArgs>` | Occurs after the content is converted and before the stream is created. Set `Cancel` to `true` to stop the export. |
| [MarkdownExported](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_MarkdownExported) | `EventHandler<RichTextEditorExportedEventArgs>` | Occurs when the Markdown stream is ready. |

### Event arguments

| Class | Member | Type | Description |
|---|---|---|---|
| `RichTextEditorImportingEventArgs` | `Cancel` | `bool` | Set to `true` to cancel the import. |
| `RichTextEditorImportedEventArgs` | `IsSuccessful` | `bool` | `true` when the import completed. |
| | `Error` | `Exception?` | The exception, if one occurred. |
| | `Message` | `string?` | An informational or error message. |
| `RichTextEditorExportingEventArgs` | `Cancel` | `bool` | Set to `true` to cancel the export. |
| `RichTextEditorExportedEventArgs` | `IsSuccessful` | `bool` | `true` when the export completed. |
| | `Stream` | `MemoryStream?` | The Markdown as UTF-8 bytes, positioned at the start. Your app must dispose it. |
| | `Message` | `string?` | An informational or error message. |
| | `Error` | `Exception?` | The exception, if one occurred. |

### Toolbar options

| `RichTextToolbarOptions` value | Description |
|---|---|
| `ImportMarkdown` | Opens a file picker and loads the selected Markdown file into the editor. |
| `ExportMarkdown` | Exports the editor content to Markdown. |

The file picker accepts these types:

* Windows: `.md` and `.markdown`.
* Android: `text/markdown`, `text/plain`, and `application/octet-stream`.
* iOS and Mac Catalyst: `net.daringfireball.markdown` and `public.plain-text`.

## Supported Markdown elements

The editor converts the following elements in both directions.

| Element | Markdown syntax |
|---|---|
| Paragraph | Plain text separated by blank lines |
| Headings 1 to 6 | `#` to `######` |
| Bold | `**text**` |
| Italic | `*text*` |
| Strikethrough | `~~text~~` |
| Inline code | `` `code` `` |
| Link | `[text](url "title")` |
| Image | `!` `[alt](src "title")` |
| Block quote | `> text` |
| Code block | Fenced with three backticks, with the language name after the opening fence |
| Horizontal line | `---` |
| Bulleted list | `- item` |
| Numbered list | `1. item` |
| Task list | `- [ ] item` and `- [x] item` |
| Table | Pipe table. The first row is the header row. |
| Line break | A backslash at the end of the line |

On export, content that has no Markdown syntax is written differently:

* Elements that the editor supports but Markdown does not, such as callouts and collapsible blocks, are written as HTML blocks.
* Formatting without Markdown syntax is not written. This includes underline, text color, highlight color, font family, font size, alignment, and line height.
* In a table, each cell is written as one line of inline content. Line breaks in a cell become spaces, and the pipe character is escaped.

On import, the parser accepts HTML in the Markdown text. An HTML block that matches no editor element is dropped.

## Examples

### Import a Markdown file with the toolbar

Add `ImportMarkdown` to the toolbar, as in [Getting started](#getting-started). The user selects a file and the editor loads it.

### Cancel an import

{% tabs %}

{% highlight xaml %}
<richTextEditor:SfRichTextEditor MarkdownImporting="OnMarkdownImporting"
                                 MarkdownImported="OnMarkdownImported" />

{% endhighlight %}

{% highlight c# %}
private void OnMarkdownImporting(object? sender, RichTextEditorImportingEventArgs e)
{
    e.Cancel = !CanReplaceContent;
}

private void OnMarkdownImported(object? sender, RichTextEditorImportedEventArgs e)
{
    StatusLabel.Text = e.IsSuccessful ? "Markdown loaded." : e.Message;
}

{% endhighlight %}

{% endtabs %}

### Insert a Markdown string

`InsertMarkdownAsync` inserts text at the cursor. It does not replace the existing content.

{% tabs %}

{% highlight xaml %}
<VerticalStackLayout>
    <Button Text="Insert Markdown" Clicked="OnInsertClicked" />
    <richTextEditor:SfRichTextEditor x:Name="editor" />
</VerticalStackLayout>

{% endhighlight %}

{% highlight c# %}
private async void OnInsertClicked(object? sender, EventArgs e)
{
    await editor.InsertMarkdownAsync("## Release notes\n\n- Added **Markdown** support\n- Fixed table export");
}

{% endhighlight %}

{% endtabs %}

### Insert at a position

{% tabs %}

{% highlight c# %}
await editor.InsertMarkdownAtAsync(0, "# Title\n\n");

{% endhighlight %}

{% endtabs %}

### Save exported Markdown

The handler writes the stream to a file in the app data folder. Replace this with your own save logic, such as a save dialog or share sheet.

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

    await Share.Default.RequestAsync(new ShareFileRequest
    {
        Title = "Share Markdown",
        File = new ShareFile(path, "text/markdown")
    });
}

{% endhighlight %}

{% endtabs %}

### Custom import workflow with FilePicker

Use your own picker when you want to insert a file at the cursor instead of replacing the content. Read the file as text and pass it to `InsertMarkdownAsync`.

{% tabs %}

{% highlight c# %}
private async void OnOpenMarkdownClicked(object? sender, EventArgs e)
{
    FileResult? file = await FilePicker.Default.PickAsync(new PickOptions
    {
        PickerTitle = "Select a Markdown file",
        FileTypes = new FilePickerFileType(new Dictionary<DevicePlatform, IEnumerable<string>>
        {
            { DevicePlatform.Android, new[] { "text/markdown", "text/plain" } },
            { DevicePlatform.iOS, new[] { "net.daringfireball.markdown", "public.plain-text" } },
            { DevicePlatform.MacCatalyst, new[] { "net.daringfireball.markdown", "public.plain-text" } },
            { DevicePlatform.WinUI, new[] { ".md", ".markdown" } }
        })
    });

    if (file == null)
    {
        return;
    }

    using Stream stream = await file.OpenReadAsync();
    using StreamReader reader = new StreamReader(stream);
    string markdown = await reader.ReadToEndAsync();

    await editor.InsertMarkdownAsync(markdown);
}

{% endhighlight %}

{% endtabs %}

## Expected output

After the user imports a file, the editor shows the formatted result: headings, lists, tables, and links appear as rich text, not as Markdown symbols. After the user exports, `MarkdownExported` runs and your handler receives the Markdown text.

![.NET MAUI Rich Text Editor Markdown import and export](images/richtexteditor-markdown-import-export.png)

## Behavior and limitations

* **Import replaces content.** The toolbar import replaces the whole document. `InsertMarkdownAsync` and `InsertMarkdownAtAsync` insert and keep the existing content.
* **Toolbar only for files.** File import and Markdown export are available through the toolbar items. The editor has no public method that returns the Markdown text or loads a Markdown file without the toolbar.
* **Cancel timing.** `MarkdownImporting` runs after the file is picked and read. Canceling it does not undo the file selection.
* **Import event on parse failure.** The editor raises `MarkdownImported` with `IsSuccessful` set to `true` after it passes the text to the parser. It does not report a parse failure.
* **Not-yet-initialized editor.** Import, export, and insert do nothing until the editor has loaded.
* **Round trips.** A round trip keeps the elements in the table above. Formatting that has no Markdown syntax is lost on export, and equivalent syntax can change, for example `*` bullets are written as `-`. Export cleans the result, so repeated blank lines become one blank line.
* **Read-only editor.** The Markdown methods do not check `ReadOnly`.
* **Platforms.** The Markdown code has no platform-specific behavior, except the file picker types listed in [Toolbar options](#toolbar-options).

## Best practices

* Handle `MarkdownExported` in every app that shows the `ExportMarkdown` item. Without a handler, the exported content is discarded.
* Warn the user before an import, because it replaces the current content. Use `MarkdownImporting` to cancel when there are unsaved changes.
* Check `IsSuccessful` and dispose `Stream` after you save it.
* Test your documents for round-trip loss if you depend on color, underline, or alignment.

## Related features

* [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar)
* [Word import and export](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/word-import-export)
* [PDF export](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/pdf-export)
