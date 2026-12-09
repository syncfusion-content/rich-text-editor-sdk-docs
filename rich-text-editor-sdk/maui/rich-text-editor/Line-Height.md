---
layout: post
title: Line Height in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to change the line height of paragraphs and headings with the toolbar item or from code in the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
keywords: maui rich text editor line height, line spacing maui rte, LineHeightItems, ApplyLineHeight, maui rte paragraph spacing
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Line Height in .NET MAUI Rich Text Editor

Line height sets the vertical space of each line in a block of text. The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) applies it to whole blocks, such as paragraphs and headings. Users change it with the **Line Height** toolbar item. Your application can change it with the `ApplyLineHeight` method.

Use line height to:

* Make dense text easier to read by increasing the spacing.
* Fit more content on a page by reducing the spacing.
* Offer your users a fixed set of spacing choices that match your design.

## Key features

* A **Line Height** toolbar item with a list of values.
* A configurable list of values through [LineHeightItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_LineHeightItems).
* The `ApplyLineHeight` method to set or clear the value from code.
* The toolbar shows the value of the block that contains the cursor.
* Line height is saved in the HTML output as an inline `line-height` style.

## Getting started

The **Line Height** toolbar item is part of the `RichTextToolbarOptions` enum. Add it to `ToolbarItems` to show it. For other toolbar settings, see [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar).

N> Populating `ToolbarItems` replaces the default toolbar items. Add every item that you want to show.

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor x:Name="richTextEditor" ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.ToolbarItems>
        <richTextEditor:RichTextToolbarItem Type="Bold" />
        <richTextEditor:RichTextToolbarItem Type="Italic" />
        <richTextEditor:RichTextToolbarItem Type="Separator" />
        <richTextEditor:RichTextToolbarItem Type="LineHeight" />
    </richTextEditor:SfRichTextEditor.ToolbarItems>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true
};
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.Bold });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.Italic });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.Separator });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.LineHeight });

{% endhighlight %}
{% endtabs %}

Place the cursor in a paragraph or heading, open the **Line Height** item, and pick a value.

![.NET MAUI Rich Text Editor line height toolbar item](images/line-height-toolbar.png)

## Supported values

The default list in `LineHeightItems` is:

| Value | Meaning |
|---|---|
| `1` | Lines are as tall as the font size. |
| `1.15` | Slightly more space than single spacing. |
| `1.5` | One and a half times the font size. |
| `2` | Double spacing. |
| `2.5` | Two and a half times the font size. |
| `3` | Triple spacing. |

A line height value is a positive number without a unit, such as `1.5`. The number is a multiple of the font size. The editor writes only values of this form to the content. A value with a unit, such as `24px`, is not written to the HTML output.

## Where line height applies

Line height is stored on the block, not on the selected text. It applies to:

* Paragraphs.
* Headings (`H1` to `H6`).

If the selection covers several blocks, the editor applies the value to each block in the selection. When the selected blocks have different values, the toolbar shows no matching item.

When the user presses Enter at the end of a block, the new block gets the same line height. This does not happen inside lists, code blocks, or table cells.

## Customize the list of values

Set `LineHeightItems` to a list of strings. The toolbar uses this list on every platform. Changing the list at run time updates the toolbar item.

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.LineHeightItems>
        <x:Array Type="{x:Type x:String}">
            <x:String>1</x:String>
            <x:String>1.25</x:String>
            <x:String>1.75</x:String>
            <x:String>2</x:String>
        </x:Array>
    </richTextEditor:SfRichTextEditor.LineHeightItems>
    <richTextEditor:SfRichTextEditor.ToolbarItems>
        <richTextEditor:RichTextToolbarItem Type="LineHeight" />
    </richTextEditor:SfRichTextEditor.ToolbarItems>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    LineHeightItems = new List<string> { "1", "1.25", "1.75", "2" }
};
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.LineHeight });

{% endhighlight %}
{% endtabs %}

## Apply line height from code

Call [ApplyLineHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ApplyLineHeight_System_String_) with a value to apply it to the blocks in the current selection. Pass `null` or an empty string to clear the line height.

{% tabs %}
{% highlight c# %}
// Apply 1.5 line spacing to the selected blocks.
richTextEditor.ApplyLineHeight("1.5");

// Remove the line height from the selected blocks.
richTextEditor.ApplyLineHeight(null);

{% endhighlight %}
{% endtabs %}

The method does nothing until the editor finishes loading.

### Example: buttons for tight and loose spacing

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<Grid RowDefinitions="Auto,*">
    <HorizontalStackLayout Spacing="8">
        <Button Text="Tight" Clicked="OnTightClicked" />
        <Button Text="Loose" Clicked="OnLooseClicked" />
        <Button Text="Reset" Clicked="OnResetClicked" />
    </HorizontalStackLayout>
    <richTextEditor:SfRichTextEditor x:Name="richTextEditor" Grid.Row="1" />
</Grid>

{% endhighlight %}
{% highlight c# %}
private void OnTightClicked(object sender, EventArgs e) => richTextEditor.ApplyLineHeight("1");

private void OnLooseClicked(object sender, EventArgs e) => richTextEditor.ApplyLineHeight("2");

private void OnResetClicked(object sender, EventArgs e) => richTextEditor.ApplyLineHeight(null);

{% endhighlight %}
{% endtabs %}

## API reference

* **[LineHeightItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_LineHeightItems)** Type: `IList<string>` Default: `1`, `1.15`, `1.5`, `2`, `2.5`, `3` The values shown in the **Line Height** toolbar item.
* **[ApplyLineHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ApplyLineHeight_System_String_)(string? value)** Returns `void`. Applies the value to the blocks in the selection. `null` or an empty string clears the value.
* **RichTextToolbarOptions.LineHeight** Enum member. Adds the **Line Height** item to the toolbar through `ToolbarItems`.

## Expected output

The **Line Height** item shows a line-spacing icon. On Windows and macOS, it opens a drop-down list. On Android and iOS, it opens a picker with **OK** and **Cancel** buttons. After you pick a value, the lines of the selected paragraph or heading move closer together or further apart.

![.NET MAUI Rich Text Editor line height applied](images/line-height-applied.png)

## User experience notes and limitations

* **Toolbar item:** The item appears only when `LineHeight` is in `ToolbarItems`.
* **Windows and macOS:** The item is a drop-down list that opens below the icon.
* **Android and iOS:** The item opens a picker. The value applies when the user selects **OK**.
* **Selected value:** The list highlights the item that equals the value of the block at the cursor. A value that is not in the list leaves the list with no selection.
* **No default entry in the list:** The default list has no entry that clears the value. Use `ApplyLineHeight(null)` to clear it.
* **Accessibility:** The toolbar item has the semantic description "LineHeight".
* **Value format:** Use unitless numbers. Values with units are not written to the HTML output.

## Best practices

* Keep the list short. Four to six values are enough for most documents.
* Use unitless values such as `1.5`, so that spacing scales with the font size.
* Store line height in the HTML content and load it back with `HtmlText`. This keeps the spacing when the user reopens the document.
* Test line height with headings. Large headings often need less spacing than body text.

## Related features

* [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar) explains how to add, remove, and style toolbar items.
* [Customization](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/customization) explains programmatic formatting and editor appearance.
* [Localization](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/localization) explains how to translate toolbar labels.
