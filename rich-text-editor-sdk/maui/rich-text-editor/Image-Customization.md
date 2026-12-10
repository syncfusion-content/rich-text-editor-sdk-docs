---
layout: post
title: Image Customization in .NET MAUI Rich Text Editor control | Syncfusion
description: Learn how to resize, align, wrap, caption, replace, and delete images, and how to configure the image quick toolbar in the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control.
platform: rich-text-editor-sdk
control: SfRichTextEditor
documentation: ug
keywords: maui rich text editor image resize, image alignment maui rte, image caption maui rte, image alt text maui rte, image quick toolbar maui, replace image maui rte
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Image Customization in .NET MAUI Rich Text Editor

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) lets users change an image after it is inserted. When the user selects an image, a quick toolbar appears next to it. The same actions are available from code. To insert images, see [Image Insertion](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/image-insertion).

![.NET MAUI Rich Text Editor image quick toolbar](images/image-customization-quick-toolbar.png)

N> Every programmatic image method works on the currently selected image. If no image is selected, the call does nothing.

## Image Settings

Use the [ImageSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) property to show or hide the quick toolbar and to set the limits of the **Change Size** dialog.

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.ImageSettings>
        <richTextEditor:RichTextEditorImageSettings MinWidth="50"
                                                    MaxWidth="600"
                                                    MinHeight="50"
                                                    MaxHeight="400"
                                                    AlwaysPreserveAspectRatio="True" />
    </richTextEditor:SfRichTextEditor.ImageSettings>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    ImageSettings = new RichTextEditorImageSettings
    {
        MinWidth = 50,
        MaxWidth = 600,
        MinHeight = 50,
        MaxHeight = 400,
        AlwaysPreserveAspectRatio = true
    }
};

{% endhighlight %}
{% endtabs %}

* **ShowQuickToolbar** Type: `bool` Default: `true` Shows the quick toolbar when an image is selected. The image methods keep working when it is `false`.
* **ImageQuickToolbarItems** Type: `ImageToolBarItemCollection` Default: empty collection (the editor then shows the default items) Items shown in the quick toolbar.
* **MinWidth** Type: `double?` Default: `null` Minimum width in pixels in the Change Size dialog. When `null`, the minimum is 8.
* **MaxWidth** Type: `double?` Default: `null` Maximum width in pixels. When `null`, the width has no maximum.
* **MinHeight** Type: `double?` Default: `null` Minimum height in pixels. When `null`, the minimum is 8.
* **MaxHeight** Type: `double?` Default: `null` Maximum height in pixels. When `null`, the height has no maximum.
* **AlwaysPreserveAspectRatio** Type: `bool` Default: `false` Keeps the width-to-height ratio while the user edits one value in the Change Size dialog.

N> The Change Size dialog accepts whole numbers only. `SetImageDimension` sends the values to the editor as given, so the limits above do not apply to it.

## Quick toolbar items

By default the quick toolbar contains `AltText`, `Caption`, `Separator`, `Alignment`, `Display`, `Wrap`, `Separator`, `Resize`, `Replace`, and `Delete`. Add items to `ImageQuickToolbarItems` to show only those items.

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

RichTextEditorImageSettings imageSettings = new RichTextEditorImageSettings();
imageSettings.ImageQuickToolbarItems.Add(new ImageToolbarItem { Type = ImageQuickToolbarItem.AltText });
imageSettings.ImageQuickToolbarItems.Add(new ImageToolbarItem { Type = ImageQuickToolbarItem.Caption });
imageSettings.ImageQuickToolbarItems.Add(new ImageToolbarItem { Type = ImageQuickToolbarItem.Separator });
imageSettings.ImageQuickToolbarItems.Add(new ImageToolbarItem { Type = ImageQuickToolbarItem.Resize });
imageSettings.ImageQuickToolbarItems.Add(new ImageToolbarItem { Type = ImageQuickToolbarItem.Delete });

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true,
    ImageSettings = imageSettings
};

{% endhighlight %}
{% endtabs %}

N> A programmatic method runs only when its matching item is in the effective item list. For example, `SetImageWrap` does nothing if `Wrap` is not in the list.

## Programmatic image APIs

* **GetSelectedImage()** Returns `Task<RichTextEditorImageInfo?>`. Returns the selected image, or `null`. Does not depend on a quick toolbar item.
* **SetImageDimension(double? width = null, double? height = null)** Returns `Task`. Pass `null` to leave a dimension unchanged. Needs the `Resize` item.
* **SetImageAlignment(RichTextEditorImageAlignment alignment)** Returns `Task`. Needs the `Alignment` item.
* **SetImageDisplay(RichTextEditorImageDisplay display)** Returns `Task`. Needs the `Display` item. Setting `Inline` removes the caption, because only block images carry a caption.
* **SetImageWrap(RichTextEditorImageWrap wrap)** Returns `Task`. Needs the `Wrap` item.
* **SetImageCaption(string caption)** Returns `Task`. Adds or changes the caption. A `null` or empty string adds a caption with the default placeholder text. Needs the `Caption` item.
* **RemoveImageCaption()** Returns `Task`. Needs the `Caption` item.
* **ReplaceImage(RichTextEditorImageSource? newSource)** Returns `Task`. Replaces the image source and keeps size, alignment, and caption. Only `Source` is used. Needs the `Replace` item.
* **ReplaceImage(string dataUri, string? altText = null)** Returns `Task`. Replaces the image source with a data URI or URL. A non-null `altText` also sets the alternative text. Needs the `Replace` item.
* **DeleteImage()** Returns `Task`. Removes the selected image. Needs the `Delete` item.

{% tabs %}
{% highlight c# %}
await richTextEditor.SetImageDimension(width: 320, height: 200);
await richTextEditor.SetImageAlignment(RichTextEditorImageAlignment.Center);
await richTextEditor.SetImageWrap(RichTextEditorImageWrap.Right);
await richTextEditor.SetImageCaption("Figure 1: Quarterly revenue");

{% endhighlight %}
{% endtabs %}

N> The editor has no public method that sets alternative text directly. Users edit it from the quick toolbar, and `GetSelectedImage` returns it in `RichTextEditorImageInfo.AltText`.

## ImageChanged event

The `ImageChanged` event fires after an image changes. `e.Action` is a string, and `e.ImageInfo` holds the state after the change.

* **ImageChanged** Type: `EventHandler<RichTextEditorImageChangedEventArgs>` Occurs after an image changes.
* **Action** Type: `string` One of `Resize`, `Replace`, `Alignment` (alignment, wrap, or display change), `CaptionChanged`, or `CaptionRemoved`.
* **ImageInfo** Type: `RichTextEditorImageInfo` The image state after the change.

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
richTextEditor.ImageChanged += OnImageChanged;

private void OnImageChanged(object sender, RichTextEditorImageChangedEventArgs e)
{
    if (e.Action == "Resize")
    {
        System.Diagnostics.Debug.WriteLine($"New size: {e.ImageInfo.Width} x {e.ImageInfo.Height}");
    }
}

{% endhighlight %}
{% endtabs %}

## Enums and image info

* **ImageQuickToolbarItem** `AltText`, `Caption`, `Alignment`, `Display`, `Wrap`, `Resize`, `Replace`, `Delete`, `Separator`.
* **RichTextEditorImageAlignment** `Left`, `Center`, `Right`, `None`. `None` removes the alignment.
* **RichTextEditorImageDisplay** `Block` (default, the image sits on its own block), `Inline` (the image sits inside a line of text).
* **RichTextEditorImageWrap** `None` (default), `Left` (image floats left, text wraps on its right), `Right` (image floats right, text wraps on its left).

`RichTextEditorImageInfo` has these read-only properties:

* **Source** Type: `string?` The image URL or data URI.
* **AltText** Type: `string?` The alternative text.
* **Title** Type: `string?` The title attribute.
* **Width**, **Height** Type: `double?` Size in pixels. `null` when the editor did not report a value.
* **Display** Type: `RichTextEditorImageDisplay` Default: `Block`.
* **Alignment** Type: `RichTextEditorImageAlignment` Default: `None`.
* **Wrap** Type: `RichTextEditorImageWrap` Default: `None`.
* **HasCaption** Type: `bool` Default: `false`.
* **CaptionText** Type: `string?` The caption text. `null` when there is no caption.
* **X**, **Y** Type: `double?` Top-left position of the image in the editor view, in pixels.
* **Indent** Type: `int` Default: `0` The indent level.

![.NET MAUI Rich Text Editor image text wrapping](images/image-customization-text-wrapping.png)
