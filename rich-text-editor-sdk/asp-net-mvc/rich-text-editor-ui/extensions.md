---
layout: post
title: Extensions in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to load features in the ASP.NET MVC Modern Rich Text Editor with the extensions property, the basic and standard presets and optional extensions.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Extensions in ASP.NET MVC Modern Rich Text Editor

In the Modern Rich Text Editor, each feature, such as tables, images or the emoji picker, ships as an extension. You choose the features an editor has by listing their extensions in the [`Extensions`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Extensions) property. Features you don't list are not loaded, and their toolbar and slash command items are not shown.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Load extensions with the extensions property

Pass the `EditorExtension` values you need to the `Extensions` property. Then add their items to the toolbar.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/extensions-load-extensions-extensions-property/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/extensions-load-extensions-extensions-property/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> Set `Extensions` when you create the editor. Changing it after the editor is rendered has no effect.

If the same extension appears more than once, for example on its own and inside a preset, the editor loads it once.

## Use the basic extension preset

`EditorExtension.Basic` loads the extensions for everyday text editing. The editor loads it when `Extensions` is not set or is an empty array, so the following two editors are the same.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/extensions-use-basic-extension-preset/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/extensions-use-basic-extension-preset/controller.cs %}
{% endhighlight %}
{% endtabs %}

The basic preset contains bold, italic, underline, strikethrough, headings and paragraph formats, blockquote, links, numbered and bulleted lists, inline code and horizontal line. Its default toolbar is:

```csharp
new string[] { "Undo", "Redo", "|", "Bold", "Italic", "Underline", "Strikethrough", "|", "Formats", "Quote", "|",
    "NumberFormatList", "BulletFormatList", "|", "Link", "|", "HorizontalLine", "InlineCode" }
```

## Use the standard extension preset

`EditorExtension.Standard` loads everything in the basic preset plus the full set of built-in editing features, such as tables, images, video, audio, font and color tools, code blocks, callouts, find and replace, import and export, and AI Assist. Use it when you want a full-featured editor without listing each extension.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/extensions-use-standard-extension-preset/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/extensions-use-standard-extension-preset/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> A preset loads features, but it does not change the toolbar. Add the items you want with [`ToolbarSettings.Items`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIToolbarSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIToolbarSettings_Items).

## Combine a preset with individual extensions

List a preset and individual extensions together to start from the preset and add only what you need.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/extensions-combine-preset-individual-extensions/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/extensions-combine-preset-individual-extensions/controller.cs %}
{% endhighlight %}
{% endtabs %}

When you list extensions without a preset, the editor loads only those extensions. For example, `.Extensions(new EditorExtension[] { EditorExtension.Bold })` gives an editor with bold formatting only.

## Features available in every editor

Some features are part of the editor core and load whatever you put in `Extensions`:

* Paragraphs and line breaks
* Undo and redo, configured with [`UndoRedoSteps`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_UndoRedoSteps) and [`UndoRedoTimer`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_UndoRedoTimer)
* Placeholder text, configured with [`Placeholder`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Placeholder)
* Inline styles kept from loaded or pasted content

## Load optional extensions

The following extensions are not part of either preset. Add them to `Extensions` when you need them.

| Extension | Feature | Settings property |
| --- | --- | --- |
| `EditorExtension.Comments` | Comments and comment threads | [`CommentSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICommentSettings.html) |
| `EditorExtension.TrackChanges` | Track changes with accept and reject | [`TrackChangesSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUITrackChangesSettings.html) |
| `EditorExtension.VersionHistory` | Saved versions with view and restore | [`VersionHistorySettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVersionHistorySettings.html) |
| `EditorExtension.Collaboration` | Real-time collaboration with Yjs | [`CollaborationSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICollaborationSettings.html) |

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/extensions-load-optional-extensions/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/extensions-load-optional-extensions/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Built-in extensions reference

| Extension | Feature | Preset |
| --- | --- | --- |
| `EditorExtension.Bold`, `EditorExtension.Italic`, `EditorExtension.Underline`, `EditorExtension.StrikeThrough` | Basic text styles | Basic |
| `EditorExtension.Formats` | Paragraph and Heading 1–4 formats | Basic |
| `EditorExtension.Quote` | Blockquote | Basic |
| `EditorExtension.Link` | Hyperlinks | Basic |
| `EditorExtension.List` | Numbered and bulleted lists | Basic |
| `EditorExtension.InlineCode` | Inline code | Basic |
| `EditorExtension.HorizontalRule` | Horizontal line | Basic |
| `EditorExtension.Subscript`, `EditorExtension.Superscript` | Subscript and superscript | Standard |
| `EditorExtension.ToUpperCase`, `EditorExtension.ToLowerCase` | Change text case | Standard |
| `EditorExtension.FontFamily`, `EditorExtension.FontSize` | Font family and font size | Standard |
| `EditorExtension.FontColor`, `EditorExtension.BackgroundColor` | Font color and background color | Standard |
| `EditorExtension.LineHeight` | Line height | Standard |
| `EditorExtension.Alignment` | Text alignment | Standard |
| `EditorExtension.IndentOutdent` | Indent and outdent | Standard |
| `EditorExtension.Checklist` | Checklists | Standard |
| `EditorExtension.Callout` | Callout blocks | Standard |
| `EditorExtension.CodeBlock` | Code blocks | Standard |
| `EditorExtension.Collapsible` | Collapsible headings and paragraphs | Standard |
| `EditorExtension.ClearFormat` | Clear formatting | Standard |
| `EditorExtension.FormatPainter` | Format painter | Standard |
| `EditorExtension.Image` | Images | Standard |
| `EditorExtension.Video` | Video | Standard |
| `EditorExtension.Audio` | Audio | Standard |
| `EditorExtension.Table` | Tables | Standard |
| `EditorExtension.SlashCommand` | Slash commands | Standard |
| `EditorExtension.Emoji` | Emoji picker and special characters | Standard |
| `EditorExtension.Mention` | Mentions | Standard |
| `EditorExtension.PasteCleanup` | Paste cleanup | Standard |
| `EditorExtension.Markdown` | Markdown value format | Standard |
| `EditorExtension.FindReplace` | Find and replace | Standard |
| `EditorExtension.SourceCode` | Source code view | Standard |
| `EditorExtension.Counter` | Word and character count | Standard |
| `EditorExtension.Resize` | Resizable editor | Standard |
| `EditorExtension.FullScreen` | Full-screen mode | Standard |
| `EditorExtension.Print` | Print | Standard |
| `EditorExtension.ImportExport` | Import and export (Word, PDF, HTML, Markdown) | Standard |
| `EditorExtension.AiAssist` | AI Assist | Standard |
| `EditorExtension.Comments` | Comments | Optional |
| `EditorExtension.TrackChanges` | Track changes | Optional |
| `EditorExtension.VersionHistory` | Version history | Optional |
| `EditorExtension.Collaboration` | Real-time collaboration | Optional |

## Toolbar and slash command items need their extension

Each toolbar, quick toolbar and slash command item belongs to an extension. If an item's extension is not loaded, the editor leaves the item out and logs a warning in the browser console that names the missing extension. Undo, Redo, separators and custom items don't need an extension and are always shown.

For example, `'Table'` in [`ToolbarSettings.Items`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIToolbarSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIToolbarSettings_Items) is shown only when `EditorExtension.Table` or `EditorExtension.Standard` is loaded.

## Load only the extensions you need

An editor initializes only the features of the extensions it loads. To keep the editor light, start from `EditorExtension.Basic` and add individual extensions instead of loading `EditorExtension.Standard` when you need only a few features.

## Troubleshoot extensions

| Problem | Cause and fix |
| --- | --- |
| A toolbar, quick toolbar or slash command item doesn't appear | Its extension is not loaded. Check the browser console for the warning that names the extension, and add it to `Extensions` |
| A command from `commands()` or a feature API does nothing | The extension that owns the command is not loaded. Load it |
| A feature's settings, such as [`TableSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUITableSettings.html), have no effect | Settings are used only when their extension is loaded |
| The console warns that `Extensions` is empty and `EditorExtension.Basic` is not loaded | No extensions are loaded and the default preset is not available. Set `Extensions` to `EditorExtension.Basic`, a preset or the extensions you need |

## See also

* [Toolbar](./toolbar/toolbar)
* [Slash commands](./slash-command)
