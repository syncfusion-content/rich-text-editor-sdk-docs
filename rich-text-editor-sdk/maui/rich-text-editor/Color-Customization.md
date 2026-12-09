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

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) draws four content elements with colors that you can change: the horizontal line, the blockquote border, inline code text, and the task list checkbox. Set these colors to match your brand or to keep the elements readable on a dark editor background.

Each color has its own property on [SfRichTextEditor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html). The default values keep the standard editor appearance, so you only set the properties that you want to change.

## Key features

* Change the color of the **horizontal line** that the `HorizontalLine` toolbar item inserts.
* Change the color of the **left border** of a blockquote.
* Change the **text color** of inline code.
* Change the **fill color** of the task list checkboxes.
* Change the colors at run time. The editor updates the content right away.
* Bind the properties to resources, so that they follow your application theme.

## How the colors reach the content

The editor shows its content in a web view. When you set one of these properties, the editor converts the value to a CSS color and updates the styles of the content. The editor applies the current values when it loads, and applies them again each time one of the four properties changes.

The properties change how the elements look in the editor. They do not add color styles to the HTML text that you get from the editor.

## Getting started

Add the namespace and set the color properties on the editor.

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

Use the `BlockQuote`, `HorizontalLine`, `InlineCode`, and `TaskList` toolbar items to add each element to the content, and the colors apply to them. See [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar) for how to add these items.

![.NET MAUI Rich Text Editor custom block colors](images/color-customization-block-elements.png)

## Configure each color

### Horizontal line color

[HorizontalLineColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_HorizontalLineColor) sets the color of the line that the `HorizontalLine` toolbar item inserts. The editor draws the line as a 4 pixel thick border in this color.

### Blockquote border color

[BlockQuoteBorderColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_BlockQuoteBorderColor) sets the color of the vertical bar on the left of a blockquote. The bar is 3 pixels wide. The property does not change the quote text.

### Inline code text color

[InlineCodeTextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_InlineCodeTextColor) sets the text color of text that has the inline code format, which the `InlineCode` toolbar item applies.

### Task list fill color

[TaskListFillColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_TaskListFillColor) sets the accent color of the checkboxes in a task list, which the `TaskList` toolbar item inserts. The color shows in the checked state.

## Change colors at run time

Set the properties from code at any time after the editor loads. The editor applies the change without reloading the content.

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<VerticalStackLayout>
    <Button Text="Use brand colors" Clicked="OnBrandColorsClicked" />
    <Button Text="Reset colors" Clicked="OnResetColorsClicked" />
    <richTextEditor:SfRichTextEditor x:Name="richTextEditor" ShowToolbar="True" />
</VerticalStackLayout>

{% endhighlight %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

private void OnBrandColorsClicked(object sender, EventArgs e)
{
    richTextEditor.HorizontalLineColor = Color.FromArgb("#6750A4");
    richTextEditor.BlockQuoteBorderColor = Color.FromArgb("#6750A4");
    richTextEditor.InlineCodeTextColor = Color.FromArgb("#B3261E");
    richTextEditor.TaskListFillColor = Color.FromArgb("#6750A4");
}

private void OnResetColorsClicked(object sender, EventArgs e)
{
    richTextEditor.HorizontalLineColor = Color.FromArgb("#CFD8DC");
    richTextEditor.BlockQuoteBorderColor = Color.FromArgb("#6B7280");
    richTextEditor.InlineCodeTextColor = Color.FromArgb("#FF0000");
    richTextEditor.TaskListFillColor = Color.FromArgb("#5A4EF5");
}

{% endhighlight %}
{% endtabs %}

## Use colors with light and dark themes

The editor sets its default theme resources for the editor background, the default text color, the placeholder color, and the table cell colors. The four colors in this article are not part of those resources. They keep their default values when the application theme changes, so set them yourself if your app supports light and dark modes.

Use `AppThemeBinding` to pick a color for each theme.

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

N> The editor background also needs a dark value in dark mode. The default `EditorBackgroundColor` is white. For toolbar colors, see [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar). To use the glass style on iOS and macOS, see [Liquid Glass Effect](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/liquid-glass-effect).

## API reference

All four properties are bindable properties of `SfRichTextEditor`, and each is of type `Color`.

* **[HorizontalLineColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_HorizontalLineColor)** Type: `Color` Default: `#CFD8DC` Color of the horizontal line.
* **[BlockQuoteBorderColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_BlockQuoteBorderColor)** Type: `Color` Default: `#6B7280` Color of the left border of a blockquote.
* **[InlineCodeTextColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_InlineCodeTextColor)** Type: `Color` Default: `#FF0000` Text color of inline code.
* **[TaskListFillColor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_TaskListFillColor)** Type: `Color` Default: `#5A4EF5` Fill color of the task list checkboxes.

The editor converts each color to a CSS `rgba` value. Transparency (alpha) is kept.

## Expected output

With the values in [Getting started](#getting-started), the horizontal line is blue, the left bar of the blockquote is green, the inline code text is pink, and the checked task list checkbox is orange. When you change a property at run time, the matching element changes color without reloading the content.

![.NET MAUI Rich Text Editor color customization](images/color-customization-expected-output.png)

## User experience notes and limitations

* **Scope:** The colors apply to every element of that type in the editor. You cannot set a different color for one blockquote or one checkbox with these properties.
* **Task list rendering:** The checkbox is a web view checkbox. The look of the check mark comes from the platform web view on Windows, Android, iOS, and macOS.
* **Output HTML:** The colors are not saved in the HTML or Markdown that the editor returns.
* **Themes:** The four colors do not change when the application theme changes. Use `AppThemeBinding` or update them when the theme changes.

## Best practices

* Keep enough contrast between each color and the editor background. Check both the light and dark themes.
* Use `AppThemeBinding` for all four colors if your app supports dark mode.
* Change the default red of inline code if it clashes with your brand colors.
* Use the same accent color for the task list fill and the toolbar selection color, so the editor looks consistent.
* Set the colors in XAML or in the constructor. Use run-time changes for theme switches or user preferences.

## Related features

* [Customization](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/customization) explains the editor background, border, and other appearance properties.
* [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar) explains the toolbar colors and items, including `HorizontalLine`, `BlockQuote`, `InlineCode`, and `TaskList`.
* [Code Block](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/codeblock) explains code blocks.
* [Liquid Glass Effect](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/liquid-glass-effect) explains the glass style on iOS and macOS.
