---
layout: post
title: Collapsible in .NET MAUI RichTextEditor | Syncfusion
description: Learn here how to create collapsible headings and paragraphs in the .NET MAUI Rich Text Editor (SfRichTextEditor).
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Collapsible headings and paragraphs in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) can turn a heading or a paragraph into the title of a collapsible section. The title stays visible, and the content below it can be hidden or shown. Hidden content stays in the document and in the saved HTML.

## Add the toolbar item

Add the `CollapsibleBlock` item to the toolbar. It is not part of the default toolbar.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.ToolbarItems>
        <richTextEditor:RichTextToolbarItem Type="CollapsibleBlock" />
    </richTextEditor:SfRichTextEditor.ToolbarItems>
</richTextEditor:SfRichTextEditor>
{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor { ShowToolbar = true };
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.CollapsibleBlock });
{% endhighlight %}

{% endtabs %}

Place the cursor in a paragraph or heading, open the **Collapsible** item, and choose Collapsible Paragraph or Collapsible Heading 1 to 4. The block becomes the title. Choosing the row that matches the current title removes the collapsible container. Choosing a different row converts the title. Use the caret next to the title to collapse or expand the section.

![.NET MAUI Rich Text Editor collapsible dropdown](images/collapsible-heading-paragraph.png)

## Methods

All methods belong to [SfRichTextEditor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) and return `Task<bool>`. The result is `true` when the command was sent to the editor, and `false` when the editor is not ready. It does not tell you whether the document changed.

* **[ToggleCollapsibleParagraphAsync()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleCollapsibleParagraphAsync)**: Makes the current block the title of a collapsible section. If the block is already a paragraph title, it removes the container. If the title is of another type, it converts it.
* **[ToggleCollapsibleHeadingAsync(int level)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleCollapsibleHeadingAsync_System_Int32_)**: Does the same for a heading title. Values below 1 become 1, and values above 6 become 6. The toolbar offers levels 1 to 4.
* **[ToggleCollapsibleStateAsync()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleCollapsibleStateAsync)**: Collapses the nearest collapsible section around the cursor when it is expanded, and expands it when it is collapsed.

{% tabs %}

{% highlight xaml %}
<Button Text="Heading 5 section" Clicked="OnHeading5Clicked" />
<Button Text="Collapse / Expand" Clicked="OnToggleStateClicked" />
{% endhighlight %}

{% highlight c# %}
private async void OnHeading5Clicked(object sender, EventArgs e)
{
    await richTextEditor.ToggleCollapsibleHeadingAsync(5);
}

private async void OnToggleStateClicked(object sender, EventArgs e)
{
    await richTextEditor.ToggleCollapsibleStateAsync();
}
{% endhighlight %}

{% endtabs %}

## Load collapsible sections from HTML

Set [TValue](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_TValue) to `HTML` and set [Value](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_Value) to HTML with this structure. `data-collapsed` is `true` when the section is collapsed. The body can contain other collapsible sections.

{% tabs %}

{% highlight c# %}
SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    TValue = RichTextEditorValueType.HTML,
    ShowToolbar = true,
    Value = "<div data-type='collapsible' data-collapsed='true'>" +
            "<div data-role='collapsible-header'><h2>What is a collapsible section?</h2></div>" +
            "<div data-role='collapsible-body-content'><p>A section whose content can be hidden.</p></div>" +
            "</div>"
};
{% endhighlight %}

{% endtabs %}
