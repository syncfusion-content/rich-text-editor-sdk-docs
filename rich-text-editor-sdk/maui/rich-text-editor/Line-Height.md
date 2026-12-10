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

Line height sets the vertical space of each line in a block of text. The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) applies it to whole blocks, such as paragraphs and headings (`H1` to `H6`). Users change it with the **Line Height** toolbar item, and your application can change it with the `ApplyLineHeight` method.

## Toolbar item

Add `LineHeight` from the `RichTextToolbarOptions` enum to `ToolbarItems` to show the item. For other toolbar settings, see [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar).

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor { ShowToolbar = true };
richTextEditor.ToolbarItems.Add(new RichTextToolbarItem { Type = RichTextToolbarOptions.LineHeight });

{% endhighlight %}
{% endtabs %}

![.NET MAUI Rich Text Editor line height applied](images/line-height-applied.png)

N> Populating `ToolbarItems` replaces the default toolbar items. Add every item that you want to show.

## Customize the list of values

Set `LineHeightItems` to a list of strings. A value is a positive number without a unit, such as `1.5`, and is a multiple of the font size. Values with units, such as `24px`, are not written to the HTML output.

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    LineHeightItems = new List<string> { "1", "1.5", "2" }
};

{% endhighlight %}
{% endtabs %}

## Apply line height from code

Call `ApplyLineHeight` to apply a value to the blocks in the current selection. Pass `null` or an empty string to clear it. The method does nothing until the editor finishes loading.

{% tabs %}
{% highlight c# %}
richTextEditor.ApplyLineHeight("1.5");

richTextEditor.ApplyLineHeight(null);

{% endhighlight %}
{% endtabs %}

## API reference

* **LineHeightItems** Type: `IList<string>` Default: `1`, `1.15`, `1.5`, `2`, `2.5`, `3` The values shown in the **Line Height** toolbar item.
* **ApplyLineHeight** Returns `void`. Applies the value to the blocks in the selection. `null` or an empty string clears the value.
* **RichTextToolbarOptions.LineHeight** Enum member. Adds the **Line Height** item to the toolbar through `ToolbarItems`.
