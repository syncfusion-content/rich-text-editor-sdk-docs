---
layout: post
title: Quick Toolbar in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to configure the contextual quick toolbars for text, links, images, tables, video and audio in the ASP.NET MVC Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Quick Toolbar in ASP.NET MVC Modern Rich Text Editor

A quick toolbar is a small toolbar that pops up next to the content the user is working on, such as selected text, a link, an image or a table. It shows the tools for that content without moving to the main toolbar. Configure it with [`QuickToolbarSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIQuickToolbarSettings.html).

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

| Property | Default |
| --- | --- |
| `Enable` | `true` |
| `Text` | `null` (no text quick toolbar) |
| `Link` | `['Open', 'Copy', 'Edit', 'Remove']` |
| `Image` | `['AltText', 'Caption', `&#124;`, 'Align', 'Display', 'WrapText', `&#124;`, 'Dimension', 'Replace', 'Remove']` |
| `Table` | `['Row', 'Column', `&#124;`, 'CellBackgroundColor', 'Align', 'VerticalAlign', 'Styles', `&#124;`, 'Remove']` |
| `Video` | `['Caption', `&#124;`, 'Align', 'Display', 'WrapText', `&#124;`, 'Dimension', 'Replace', 'PlaybackSettings', `&#124;`, 'Remove']` |
| `Audio` | `['Caption', `&#124;`, 'Align', 'Display', 'WrapText', `&#124;`, 'Replace', 'PlaybackSettings', `&#124;`, 'Remove']` |
| [`EnableAppendToBody`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIQuickToolbarSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIQuickToolbarSettings_EnableAppendToBody) | `false` |

## Enable or disable the quick toolbar

Set `QuickToolbarSettings.Enable` to `false` to turn off every quick toolbar.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/quick-toolbar-enable-disable-quick-toolbar/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/quick-toolbar-enable-disable-quick-toolbar/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Text quick toolbar

The text quick toolbar opens when the user selects text. It is off by default; set `Text` to the items you want. It accepts any main toolbar item.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/quick-toolbar-text-quick-toolbar/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/quick-toolbar-text-quick-toolbar/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Link quick toolbar

Opens when the cursor is in a link.

| Item | Action |
| --- | --- |
| `Open` | Opens the link |
| `Copy` | Copies the link address |
| `Edit` | Opens the link dialog |
| `Remove` | Removes the link and keeps its text |

## Image quick toolbar

Opens when the user selects an image.

| Item | Action |
| --- | --- |
| `AltText` | Sets the alternative text |
| `Caption` | Adds or removes a caption |
| `Align` | Aligns the image left, center or right |
| `Display` | Shows the image inline or as a block |
| `WrapText` | Wraps text to the left or right of the image |
| `Dimension` | Sets the width and height |
| `Replace` | Replaces the image |
| `Remove` | Deletes the image |

## Table quick toolbar

Opens when the cursor is in a table.

| Item | Action |
| --- | --- |
| `Row` | Inserts or deletes rows, and turns the header row on or off |
| `Column` | Inserts or deletes columns, and turns the header column on or off |
| `CellBackgroundColor` | Sets the background color of the selected cells |
| `Align` | Aligns cell content horizontally |
| `VerticalAlign` | Aligns cell content to the top, middle or bottom |
| `Styles` | Applies dashed borders or alternate row colors to the table |
| `MergeCells` | Merges or splits cells |
| `CellProperties` | Opens the cell properties dialog |
| `TableProperties` | Opens the table properties dialog |
| `Remove` | Deletes the table |

`MergeCells`, `CellProperties` and `TableProperties` are not in the default list. Add them to `QuickToolbarSettings.Table` to show them.

## Video and audio quick toolbars

Open when the user selects a video or an audio element. Both offer `Caption`, `Align`, `Display`, `WrapText`, `Replace`, `PlaybackSettings` and `Remove`. The video quick toolbar also offers `Dimension`.

## Customize quick toolbar items

Set any quick toolbar list to the items you want, in order. Use `'|'` for separators and objects with an `actionId` for custom items.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/quick-toolbar-customize-quick-toolbar-items/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/quick-toolbar-customize-quick-toolbar-items/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Append the quick toolbar to the document body

When the editor sits in a narrow or scrollable container, the quick toolbar can be clipped. Set [`EnableAppendToBody`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIQuickToolbarSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIQuickToolbarSettings_EnableAppendToBody) to `true` to mount it on `document.body`.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/quick-toolbar-append-quick-toolbar-document-body/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/quick-toolbar-append-quick-toolbar-document-body/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Toolbar](./toolbar/toolbar)
* [Custom toolbar items](./toolbar/custom-toolbar-items)
* [Images](./media/images)
* [Tables](./table)
