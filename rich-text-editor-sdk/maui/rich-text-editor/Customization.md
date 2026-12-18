---
layout: post
title: Customization in .NET MAUI Rich Text Editor | Syncfusion®
description: Learn here all about customization support in the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control, including the toolbar, and more.
platform: rich-text-editor-sdk 
control: Rich Text Editor
documentation: ug
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Customization in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://www.syncfusion.com/rich-text-editor-sdk/maui-rich-text-editor) control provides extensive options for customizing its appearance and functionality, from the editor area to programmatic formatting and hyperlink management.

## Customizing Editor Appearance

The [SfRichTextEditor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) provides several properties to customize the appearance of the main editor area, including its background, border, and text wrapping behavior.

*   [EditorBackgroundColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_EditorBackgroundColor): Sets the background color of the content area. Default value is `Colors.White` (Color).
*   [BorderColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_BorderColor): Sets the color of the border around the editor control. Default value is `#CAC4D0` (Color).
*   [BorderThickness](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_BorderThickness): Sets the thickness of the border. Default value is `1.0d` (double).
*   [EnableWordWrap](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_EnableWordWrap): Specifies whether text should wrap when it reaches the edge of the editor. By default, this is `True`.

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor EditorBackgroundColor="LightYellow"
                      BorderColor="SlateGray"
                      BorderThickness="2"
                      EnableWordWrap="True"/>

{% endhighlight %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
richTextEditor.EditorBackgroundColor = Colors.LightYellow;
richTextEditor.BorderColor = Colors.SlateGray;
richTextEditor.BorderThickness = 2;
richTextEditor.EnableWordWrap = true;

{% endhighlight %}
{% endtabs %}

![.NET MAUI Customizing Rich Text Editor](images/richtexteditor-custom-editor.png)

### Customizing Content Element Colors

The editor lets you change the colors of four content elements: the horizontal line, the blockquote border, inline code text, and the task list checkbox. Each color has its own property, and the editor updates the content right away when a property changes.

*   [HorizontalLineColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_HorizontalLineColor): Sets the color of the line that the `HorizontalLine` toolbar item inserts. The line is a 4 pixel thick border. Default value is `#CFD8DC` (Color).
*   [BlockQuoteBorderColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_BlockQuoteBorderColor): Sets the color of the 3 pixel wide left border of a blockquote. The quote text is not changed. Default value is `#6B7280` (Color).
*   [InlineCodeTextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_InlineCodeTextColor): Sets the text color of inline code. Default value is `#FF0000` (Color).
*   [TaskListFillColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_TaskListFillColor): Sets the fill color of the task list checkboxes in the checked state. Default value is `#5A4EF5` (Color).

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True"
                                 HorizontalLineColor="#1E88E5"
                                 BlockQuoteBorderColor="#43A047"
                                 InlineCodeTextColor="#D81B60"
                                 TaskListFillColor="#FB8C00" />

{% endhighlight %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    HorizontalLineColor = Color.FromArgb("#1E88E5"),
    BlockQuoteBorderColor = Color.FromArgb("#43A047"),
    InlineCodeTextColor = Color.FromArgb("#D81B60"),
    TaskListFillColor = Color.FromArgb("#FB8C00")
};

{% endhighlight %}
{% endtabs %}

> **Note:** The colors apply to every element of that type, and they are not saved in the HTML or Markdown output. Transparency (alpha) is kept.

![.NET MAUI Rich Text Editor custom block colors](images/color-customization-block-elements.png)

## Enable Grouped Toolbar Items

The Overlay Toolbar enhances the mobile editing experience by displaying context-aware formatting options directly near the selected content. When the [IsGrouped](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_IsGrouped) property is enabled, related toolbar items are organized into grouped overlay menus, providing a cleaner and more intuitive interface while optimizing screen space on mobile platforms. This allows users to quickly access formatting commands without interrupting their editing workflow.

{% tabs %}
{% highlight xaml %}
 <richTextEditor:SfRichTextEditor x:Name="richTextEditor" ShowToolbar="True" IsGrouped="True">
     <richTextEditor:SfRichTextEditor.ToolbarItems>
         <richTextEditor:RichTextToolbarItem Type="Bold" />
         <richTextEditor:RichTextToolbarItem Type="Italic" />
         <richTextEditor:RichTextToolbarItem Type="Underline" />
         <richTextEditor:RichTextToolbarItem Type="BulletList" />
         <richTextEditor:RichTextToolbarItem Type="NumberList" />
         <richTextEditor:RichTextToolbarItem Type="Alignment" />
         <richTextEditor:RichTextToolbarItem Type="Hyperlink" />
         <richTextEditor:RichTextToolbarItem Type="Undo" />
         <richTextEditor:RichTextToolbarItem Type="Redo" />
     </richTextEditor:SfRichTextEditor.ToolbarItems>
 </richTextEditor:SfRichTextEditor>
{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
richTextEditor.ShowToolbar = true;
richTextEditor.IsGrouped = true;
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem() { Type = RichTextToolbarOptions.Bold });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem() { Type = RichTextToolbarOptions.Italic });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem() { Type = RichTextToolbarOptions.Underline });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem() { Type = RichTextToolbarOptions.NumberList });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem() { Type = RichTextToolbarOptions.BulletList });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem() { Type = RichTextToolbarOptions.Alignment });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem() { Type = RichTextToolbarOptions.Hyperlink });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem() { Type = RichTextToolbarOptions.Undo });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem() { Type = RichTextToolbarOptions.Redo });

{% endhighlight %}
{% endtabs %}

![.NET MAUI Rich Text Editor Grouped Overlay Toolbar](images/richtexteditor-isgrouped.png)

## Programmatic Formatting

The [SfRichTextEditor]((https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html)) provides a comprehensive set of methods to apply formatting programmatically. These methods are useful when you want to create your own custom UI for formatting or apply styles dynamically without relying on the built-in toolbar.

The following code examples assume you have an instance of `SfRichTextEditor` named `richTextEditor`.

### Toggling Character Formatting

You can easily toggle common text styles like bold, italic, underline, and change the casing of the current text selection.

*   [ToggleBold()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleBold): Toggles the bold style.
*   [ToggleItalic()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleItalic): Toggles the italic style.
*   [ToggleUnderline()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleUnderline): Toggles the underline style.
*   [ToggleStrikethrough()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleStrikethrough): Toggles the strikethrough style.
*   [ToggleSubscript()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleSubscript): Toggles the subscript style.
*   [ToggleSuperscript()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleSuperscript): Toggles the superscript style.
*   [Uppercase()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_Uppercase): Converts the selected text to uppercase.
*   [Lowercase()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_Lowercase): Converts the selected text to lowercase.

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
// Toggle bold on the selected text
richTextEditor.ToggleBold();

// Toggle italic on the selected text
richTextEditor.ToggleItalic();

// Toggle underline on the selected text
richTextEditor.ToggleUnderline();

{% endhighlight %}
{% endtabs %}

### Toggling List Formatting

You can format the selected paragraphs as a bulleted or numbered list.

*   [ToggleBulletList()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleBulletList): Toggles a bulleted list for the selected paragraphs.
*   [ToggleNumberedList()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleNumberedList): Toggles a numbered list for the selected paragraphs.

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
// Apply or remove a bulleted list from the current paragraph
richTextEditor.ToggleBulletList();

// Apply or remove a numbered list from the current paragraph
richTextEditor.ToggleNumberList();

{% endhighlight %}
{% endtabs %}

### Applying Text Alignment

These methods allow you to set the text alignment for the selected paragraphs.

*   [AlignLeft()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_AlignLeft): Aligns the text to the left.
*   [AlignRight()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_AlignRight): Aligns the text to the right.
*   [AlignCenter()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_AlignCenter): Centers the text.
*   [AlignJustify()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_AlignJustify): Justifies the text.

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
// Justify the text in the current paragraph
richTextEditor.AlignJustify();

// Align the text to the right
richTextEditor.AlignRight();

{% endhighlight %}
{% endtabs %}

### Applying Line Height

Line height sets the vertical space of each line in a block, such as a paragraph or a heading (`H1` to `H6`).

*   [LineHeightItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_LineHeightItems): Gets or sets the values shown in the **Line Height** toolbar item. Type: `IList<string>`. Default value is `1`, `1.15`, `1.5`, `2`, `2.5`, `3`. A value is a positive number without a unit, such as `1.5`, and is a multiple of the font size. Values with units, such as `24px`, are not written to the HTML output.
*   [ApplyLineHeight(string? lineHeight)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ApplyLineHeight_System_String_): Applies the value to the blocks in the current selection. Pass `null` or an empty string to clear it. The method does nothing until the editor finishes loading.

To show the **Line Height** item in the toolbar, add `RichTextToolbarOptions.LineHeight` to [ToolbarItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToolbarItems).

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    LineHeightItems = new List<string> { "1", "1.5", "2" }
};
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.LineHeight });

// Apply a line height to the selected blocks
richTextEditor.ApplyLineHeight("1.5");

// Clear the line height
richTextEditor.ApplyLineHeight(null);

{% endhighlight %}
{% endtabs %}

> **Note:** Populating `ToolbarItems` replaces the default toolbar items. Add every item that you want to show.

![.NET MAUI Rich Text Editor line height applied](images/line-height-applied.png)

### Applying Specific Styles

These methods apply specific formatting values to the current selection.

*   [ApplyFontFamily(string fontName)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ApplyFontFamily_System_String_): Applies the specified font family.
*   [ApplyFontSize(double fontSize)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ApplyFontSize_System_Double_): Applies the specified font size.
*   [ApplyTextColor(Color textColor)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ApplyTextColor_Microsoft_Maui_Graphics_Color_): Applies the specified text color.
*   [ApplyHighlightColor(Color highlightColor)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ApplyHighlightColor_Microsoft_Maui_Graphics_Color_): Applies the specified highlight color.
*   [ApplyParagraphFormat(RichTextEditorParagraphFormat format)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ApplyParagraphFormat_Syncfusion_Maui_RichTextEditor_RichTextEditorParagraphFormat_): Applies a paragraph format, such as a heading.

The following table lists the available values for the `RichTextEditorParagraphFormat` enum:

| Value | Description |
|---|---|
| `Paragraph` | Normal paragraph. |
| `Heading1` | Heading level 1. |
| `Heading2` | Heading level 2. |
| `Heading3` | Heading level 3. |
| `Heading4` | Heading level 4. |

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
// Apply a new font family and size
richTextEditor.ApplyFontFamily("Arial");
richTextEditor.ApplyFontSize(18);

// Apply a text color and highlight color
richTextEditor.ApplyTextColor(Colors.Blue);
richTextEditor.ApplyHighlightColor(Colors.Yellow);

// Format the current paragraph as a heading 1
richTextEditor.ApplyParagraphFormat(RichTextEditorParagraphFormat.Heading1);

{% endhighlight %}
{% endtabs %}

## Managing Hyperlinks

The [SfRichTextEditor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) allows you to programmatically insert, edit, and remove hyperlinks from the content.

### Insert a Hyperlink

Use the [InsertHyperlink(string displayText, string url)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_InsertHyperlink_System_String_System_String_) method to add a new hyperlink at the current cursor position or over the selected text.

*   `displayText`: The text to be displayed for the hyperlink.
*   `url`: The URL the hyperlink will point to.

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
// Insert a new hyperlink
richTextEditor.InsertHyperlink("Example", "https://example.com");

{% endhighlight %}
{% endtabs %}

### Edit a Hyperlink

Use the [EditHyperlink(string text, string oldUrl, string newUrl)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_EditHyperlink_System_String_System_String_System_String_) method to modify an existing hyperlink's target URL.

*   `text`: The existing display text for the hyperlink.
*   `oldUrl`: The original URL of the hyperlink you want to edit.
*   `newUrl`: The new URL for the hyperlink.

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
// Change the URL of an existing hyperlink
richTextEditor.EditHyperlink("Example", "https://example.com", "https://www.google.com/");

{% endhighlight %}
{% endtabs %}

### Remove a Hyperlink

Use the [RemoveHyperlink(string text, string url)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_RemoveHyperlink_System_String_System_String_) method to remove a hyperlink from the document. The display text will remain in place as plain text.

*   `text`: The display text of the hyperlink to remove.
*   `url`: The URL of the hyperlink to remove.

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
// Remove a specific hyperlink, keeping its text
richTextEditor.RemoveHyperlink("Example", "https://www.google.com/");

{% endhighlight %}
{% endtabs %}


