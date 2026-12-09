---
layout: post
title: Collapsible headings and paragraphs in .NET MAUI Rich Text Editor | Syncfusion
description: Learn here how to create collapsible headings and paragraphs, expand and collapse sections, and nest them in the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
keywords: maui rich text editor collapsible, maui rte collapsible heading, maui rte collapsible paragraph, ToggleCollapsibleHeadingAsync, ToggleCollapsibleParagraphAsync, ToggleCollapsibleStateAsync, CollapsibleBlock.
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Collapsible headings and paragraphs in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) can turn a heading or a paragraph into the title of a collapsible section. The title stays visible, and the content below it can be hidden or shown. Hidden content stays in the document.

Common scenarios:

* Long documents, such as manuals or meeting notes, where readers jump between sections.
* FAQ pages where each question is a collapsible title.
* Notes with optional details that most readers do not need to see.

## Key features

* Make a paragraph or a heading (levels 1 to 6) the title of a collapsible section.
* Collapse and expand a section from the toolbar, from code, or with the caret next to the title.
* Nest collapsible sections inside other collapsible sections.
* Collapsed content is preserved in the document and in the saved HTML.

## Document structure

A collapsible section has two parts:

* **Header**: one heading or one paragraph. It is the visible title.
* **Body**: the blocks that are hidden when the section is collapsed. The body can contain other collapsible sections.

In HTML, a section has this shape:

```html
<div data-type='collapsible' data-collapsed='false'>
  <div data-role='collapsible-header'><h2>Title</h2></div>
  <div data-role='collapsible-body-content'><p>Hidden content</p></div>
</div>
```

The `data-collapsed` attribute is `true` when the section is collapsed. The trigger type is not stored as a separate value. The editor reads it from the block inside the header: a heading gives a heading trigger with its level, and a paragraph gives a paragraph trigger.

In the block model, a section is a `CollapsibleNode` with a `CollapsibleAttrs.Collapsed` property, one `CollapsibleHeaderNode` and one `CollapsibleBodyNode`. For more information about the block model, see [Block Schema](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/block-schema).

## Getting started

Add the `CollapsibleBlock` item to the toolbar.

{% tabs %}

{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.ToolbarItems>
        <richTextEditor:RichTextToolbarItem Type="CollapsibleBlock" />
        <richTextEditor:RichTextToolbarItem Type="Bold" />
        <richTextEditor:RichTextToolbarItem Type="Italic" />
    </richTextEditor:SfRichTextEditor.ToolbarItems>
</richTextEditor:SfRichTextEditor>
{% endhighlight %}

{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true
};

richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.CollapsibleBlock });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.Bold });
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.Italic });
{% endhighlight %}

{% endtabs %}

For more information about the toolbar, see [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar).

## Configuration step by step

### Create a collapsible section from the toolbar

1. Place the cursor in the paragraph or heading that you want to use as the title.
2. Open the **Collapsible** item in the toolbar.
3. Choose one of the rows: Collapsible Paragraph, or Collapsible Heading 1 to 4.

The editor wraps the current block in a collapsible section. The block becomes the title.

![.NET MAUI Rich Text Editor collapsible dropdown](images/collapsible-toolbar-dropdown.png)

### Remove or change a collapsible section

Place the cursor in the title and choose a row again:

* Choosing the row that matches the current title removes the collapsible container.
* Choosing a different row converts the title in place. For example, choosing Collapsible Heading 2 on a Heading 1 title changes the title to a Heading 2.

The dropdown highlights the row that matches the title at the cursor. The label of the dropdown always stays "Collapsible".

### Collapse and expand

Use the caret that the editor shows next to the title to collapse or expand the section. To do the same from code, call `ToggleCollapsibleStateAsync`.

There are no separate Collapse and Expand toolbar items.

### Nest sections

The body of a section can contain another collapsible section. Place the cursor in a block inside the body and create a collapsible section as described above.

## API reference

### Toolbar item

* **CollapsibleBlock** `RichTextToolbarOptions`: Shows a dropdown that makes the current paragraph or heading the title of a collapsible section.

The dropdown has five rows in this order:

| Row | Method that runs |
|---|---|
| Collapsible Paragraph | `ToggleCollapsibleParagraphAsync()` |
| Collapsible Heading 1 | `ToggleCollapsibleHeadingAsync(1)` |
| Collapsible Heading 2 | `ToggleCollapsibleHeadingAsync(2)` |
| Collapsible Heading 3 | `ToggleCollapsibleHeadingAsync(3)` |
| Collapsible Heading 4 | `ToggleCollapsibleHeadingAsync(4)` |

### Methods

All methods are on [SfRichTextEditor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html). They return `Task<bool>`. The result is `true` when the command was sent to the editor, and `false` when the editor is not ready. The result does not tell you whether the document changed.

* [ToggleCollapsibleParagraphAsync()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleCollapsibleParagraphAsync): Makes the current block the title of a collapsible section. If the block is already a paragraph title, it removes the collapsible container. If the block is a title of another type, it converts the title.
* [ToggleCollapsibleHeadingAsync(int level)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleCollapsibleHeadingAsync_System_Int32_): Does the same for a heading title of the given level. Values below 1 become 1, and values above 6 become 6. The toolbar offers levels 1 to 4. Levels 5 and 6 are available only through this method.
* [ToggleCollapsibleStateAsync()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ToggleCollapsibleStateAsync): Collapses the nearest collapsible section when it is expanded, and expands it when it is collapsed. The method uses the collapsed state that the editor last reported for the cursor position.

## Examples

### Basic example: toolbar item

{% tabs %}

{% highlight xaml %}
<richTextEditor:SfRichTextEditor x:Name="richTextEditor"
                                 TValue="HTML"
                                 ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.ToolbarItems>
        <richTextEditor:RichTextToolbarItem Type="CollapsibleBlock" />
    </richTextEditor:SfRichTextEditor.ToolbarItems>
</richTextEditor:SfRichTextEditor>
{% endhighlight %}

{% highlight c# %}
SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    TValue = RichTextEditorValueType.HTML,
    ShowToolbar = true
};

richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.CollapsibleBlock });
{% endhighlight %}

{% endtabs %}

### Load content with collapsible sections

Set the `Value` property to HTML that uses the structure described in [Document structure](#document-structure). Set `TValue` to `HTML`.

{% tabs %}

{% highlight xaml %}
<richTextEditor:SfRichTextEditor TValue="HTML" ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.Value>
        <![CDATA[
        <div data-type='collapsible' data-collapsed='true'>
          <div data-role='collapsible-header'><h2>What is a collapsible section?</h2></div>
          <div data-role='collapsible-body-content'><p>A section whose content can be hidden.</p></div>
        </div>
        ]]>
    </richTextEditor:SfRichTextEditor.Value>
</richTextEditor:SfRichTextEditor>
{% endhighlight %}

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

### Use methods from your own buttons

This example adds a button that makes the current block a Heading 5 title, and a button that collapses or expands the section at the cursor.

{% tabs %}

{% highlight xaml %}
<Grid RowDefinitions="Auto,*">
    <HorizontalStackLayout Spacing="8">
        <Button Text="Heading 5 section" Clicked="OnHeading5Clicked" />
        <Button Text="Collapse / Expand" Clicked="OnToggleStateClicked" />
    </HorizontalStackLayout>
    <richTextEditor:SfRichTextEditor x:Name="richTextEditor" Grid.Row="1" ShowToolbar="True" />
</Grid>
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

### Nested sections in HTML

{% tabs %}

{% highlight c# %}
richTextEditor.Value =
    "<div data-type='collapsible' data-collapsed='false'>" +
      "<div data-role='collapsible-header'><h1>Chapter 1</h1></div>" +
      "<div data-role='collapsible-body-content'>" +
        "<p>Introduction.</p>" +
        "<div data-type='collapsible' data-collapsed='true'>" +
          "<div data-role='collapsible-header'><h2>Section 1.1</h2></div>" +
          "<div data-role='collapsible-body-content'><p>Details.</p></div>" +
        "</div>" +
      "</div>" +
    "</div>";
{% endhighlight %}

{% endtabs %}

## Expected output

A collapsible section shows its title with a caret next to it. When the section is expanded, the body appears below the title. When it is collapsed, only the title is visible. The **Collapsible** toolbar item opens a list with Collapsible Paragraph and Collapsible Heading 1 to 4.

![.NET MAUI Rich Text Editor collapsible sections](images/collapsible-sections.png)

## User experience notes and limitations

* The title must be a heading or a paragraph. Other block types cannot be the title.
* The toolbar offers Collapsible Heading 1 to 4. Use `ToggleCollapsibleHeadingAsync` for levels 5 and 6.
* The toolbar item is a picker with **OK** and **Cancel** buttons on Android and iOS, and a dropdown on Windows and macOS (Mac Catalyst).
* The toolbar and the methods use the block at the cursor. Place the cursor in the block first.
* `ToggleCollapsibleStateAsync` acts on the nearest collapsible section around the cursor.
* The return value of the methods reports that the command was sent, not that the document changed.
* Collapsed content stays in `Value`. The saved HTML contains the full body, and `data-collapsed` records the state.
* The collapsible container is not added to the default toolbar. Add the `CollapsibleBlock` item to `ToolbarItems` to use it.

## Best practices

* Use headings as titles for long documents, and paragraphs as titles for short questions or notes.
* Keep the heading levels consistent. A level 2 title inside a level 1 section keeps the outline readable.
* Limit nesting to two or three levels so readers can find content.
* Save collapsed state with the content. Load the `Value` back with `TValue` set to `HTML` to restore it.

## Related features

* [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar)
* [Block Schema](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/block-schema)
* [Advanced Features](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/advanced-features)
* [Code block](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/codeblock)
