---
layout: post
title: Color Customization in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to change the colors of the horizontal line, blockquote border, inline code text, and task list checkbox in the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
keywords: maui rich text editor color, horizontal line color maui rte, blockquote border color, inline code color maui rte, task list color maui rte, maui rte dark theme
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Color Customization in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) lets you change the colors of four content elements: the horizontal line, the blockquote border, inline code text, and the task list checkbox. Each color has its own property on `SfRichTextEditor`, and the editor updates the content right away when a property changes.

## Element colors

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor x:Name="richTextEditor"
                                 ShowToolbar="True"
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

![.NET MAUI Rich Text Editor custom block colors](images/color-customization-block-elements.png)

* **HorizontalLineColor** Type: `Color` Default: `#CFD8DC` Color of the line that the `HorizontalLine` toolbar item inserts. The line is a 4 pixel thick border.
* **BlockQuoteBorderColor** Type: `Color` Default: `#6B7280` Color of the 3 pixel wide left border of a blockquote. The quote text is not changed.
* **InlineCodeTextColor** Type: `Color` Default: `#FF0000` Text color of inline code.
* **TaskListFillColor** Type: `Color` Default: `#5A4EF5` Fill color of the task list checkboxes in the checked state.

N> The colors apply to every element of that type, and they are not saved in the HTML or Markdown output. Transparency (alpha) is kept.

## Light and dark themes

The four colors do not change when the application theme changes. Use `AppThemeBinding` to set a color for each theme. The default `EditorBackgroundColor` is white, so set a dark value for it as well.

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True"
    EditorBackgroundColor="{AppThemeBinding Light=White, Dark=#1C1B1F}"
    HorizontalLineColor="{AppThemeBinding Light=#CFD8DC, Dark=#49454F}"
    BlockQuoteBorderColor="{AppThemeBinding Light=#6B7280, Dark=#9CA3AF}"
    InlineCodeTextColor="{AppThemeBinding Light=#B3261E, Dark=#F2B8B5}"
    TaskListFillColor="{AppThemeBinding Light=#5A4EF5, Dark=#CFBCFF}" />

{% endhighlight %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor { ShowToolbar = true };

richTextEditor.SetAppThemeColor(SfRichTextEditor.EditorBackgroundColorProperty, Colors.White, Color.FromArgb("#1C1B1F"));
richTextEditor.SetAppThemeColor(SfRichTextEditor.HorizontalLineColorProperty, Color.FromArgb("#CFD8DC"), Color.FromArgb("#49454F"));
richTextEditor.SetAppThemeColor(SfRichTextEditor.BlockQuoteBorderColorProperty, Color.FromArgb("#6B7280"), Color.FromArgb("#9CA3AF"));
richTextEditor.SetAppThemeColor(SfRichTextEditor.InlineCodeTextColorProperty, Color.FromArgb("#B3261E"), Color.FromArgb("#F2B8B5"));
richTextEditor.SetAppThemeColor(SfRichTextEditor.TaskListFillColorProperty, Color.FromArgb("#5A4EF5"), Color.FromArgb("#CFBCFF"));

{% endhighlight %}
{% endtabs %}
