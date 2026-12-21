---
layout: post
title: Paste Cleanup in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to control the formatting, tags, and styles kept when users paste content into the .NET MAUI Rich Text Editor (SfRichTextEditor)
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Paste Cleanup in .NET MAUI Rich Text Editor

Content copied from web pages, Microsoft Word, or other applications often carries inline styles, CSS classes, and markup that does not belong in your document. The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) cleans this content before it inserts it. Configure the cleanup with the [PasteCleanupSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_PasteCleanupSettings) property.

## Paste cleanup settings

`PasteCleanupSettings` is a bindable property of type [RichTextEditorPasteCleanupSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorPasteCleanupSettings.html). All properties of the settings object are bindable.

* **[PlainText](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorPasteCleanupSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorPasteCleanupSettings_PlainText)** Type: `bool` Default: `false` Inserts pasted content as plain text. When `true`, the other settings have no effect.
* **[KeepFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorPasteCleanupSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorPasteCleanupSettings_KeepFormat)** Type: `bool` Default: `true` Keeps inline formatting such as bold, italic, links, and `span` styling. When `false`, the editor removes styles and inline formatting tags and keeps block structure.
* **[DeniedTags](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorPasteCleanupSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorPasteCleanupSettings_DeniedTags)** Type: `IList<string>` Default: empty list. Tag names, without angle brackets and not case-sensitive, that the editor removes from pasted content. The editor keeps the text of a removed tag.
* **[AllowedStyles](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorPasteCleanupSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorPasteCleanupSettings_AllowedStyles)** Type: `IList<string>` Default: `font-weight`, `font-style`, `text-decoration`, `text-transform`. CSS property names that the editor keeps in `style` attributes when `KeepFormat` is `true`.

## Paste as plain text

The following example inserts pasted content as plain text.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.PasteCleanupSettings>
        <richTextEditor:RichTextEditorPasteCleanupSettings PlainText="True" />
    </richTextEditor:SfRichTextEditor.PasteCleanupSettings>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    PasteCleanupSettings = new RichTextEditorPasteCleanupSettings
    {
        PlainText = true
    }
};

{% endhighlight %}

{% endtabs %}

![.NET MAUI Rich Text Editor paste as plain text](images/paste-cleanup-plain-text.png)

## Remove tags and keep selected styles

The following example removes `table` and `img` tags and keeps only the listed CSS properties.

{% tabs %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    PasteCleanupSettings = new RichTextEditorPasteCleanupSettings
    {
        KeepFormat = true,
        DeniedTags = new List<string> { "table", "img" },
        AllowedStyles = new List<string> { "font-weight", "font-style", "text-decoration", "color" }
    }
};

{% endhighlight %}

{% endtabs %}

With the default `AllowedStyles`, the editor removes the `class` attribute, Microsoft Office-specific CSS properties, and any property that is not in the list:

```html
<!-- Clipboard HTML -->
<p class="MsoNormal" style="color:red;font-weight:bold;mso-line-height-alt:12pt">Hello</p>

<!-- Inserted HTML -->
<p style="font-weight:bold">Hello</p>
```

> **Note:** `DeniedTags` and `AllowedStyles` are read when you assign them. Assign a new list to apply a change. Calling `Add` on the existing list does not update the editor. The editor always removes scripts, `on*` event attributes, unsafe URLs, and Word markup from pasted HTML. Pasting inside a code block always inserts plain text.
