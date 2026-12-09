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

The [.NET MAUI Rich Text Editor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) lets users change an image after it is inserted. When the user selects an image, a quick toolbar appears next to it. The same actions are available from code, so an application can change an image without showing the quick toolbar.

This article covers changing size, alignment, display mode, text wrapping, caption, alternative text, and the image source. To insert images, see [Image Insertion](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/image-insertion).

Common scenarios include:

* Articles and blog editors where images float beside text.
* Documentation tools that require alternative text on every image.
* Forms that limit image size so that content fits a fixed layout.

## Key features

* **Resize** an image to exact pixel dimensions, with optional minimum and maximum limits and an aspect ratio lock.
* **Align** an image to the left, center, or right.
* **Display** an image as a block or inline with text.
* **Wrap** text around the left or right side of an image.
* **Add or remove a caption** below an image.
* **Edit alternative text** for accessibility.
* **Replace** the image source while keeping size, alignment, and caption.
* **Delete** the selected image.
* **Customize the quick toolbar**: show or hide it, and choose which items it contains and in what order.
* **React to changes** with the `ImageChanged` event.

## Workflow

1. The user taps or clicks an image. The editor marks the image as selected and stores its current state.
2. The quick toolbar opens next to the image. Programmatic image methods now act on this image.
3. The user picks an action, or the application calls a method on [SfRichTextEditor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html).
4. The editor applies the change and raises `ImageChanged`. The quick toolbar moves to follow the image.
5. The user taps outside the image. The quick toolbar closes and `GetSelectedImage` returns `null`.

N> Every programmatic image method works on the currently selected image. If no image is selected, the call does nothing.

## Getting started

Add the namespace and create the editor. Image customization is on by default, so no extra setup is needed to get the quick toolbar.

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor x:Name="richTextEditor"
                                 ShowToolbar="True" />

{% endhighlight %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor
{
    ShowToolbar = true
};

{% endhighlight %}
{% endtabs %}

Insert an image with the `Image` toolbar item, then tap the image. The quick toolbar appears.

![.NET MAUI Rich Text Editor image quick toolbar](images/image-customization-quick-toolbar.png)

## Image quick toolbar

The quick toolbar is a floating bar that shows the actions for the selected image. By default it contains these items, in this order:

| Item | Enum value | What it does |
|------|------------|--------------|
| Alternative text | `AltText` | Opens a dialog to edit the alternative text. |
| Caption | `Caption` | Adds a caption if the image has none. Removes it if the image has one. |
| Separator | `Separator` | Draws a divider. |
| Alignment | `Alignment` | Opens a menu with Align Left, Align Center, and Align Right. |
| Display | `Display` | Opens a menu with Inline and Break. |
| Wrap | `Wrap` | Opens a menu with Wrap Left and Wrap Right. |
| Separator | `Separator` | Draws a divider. |
| Resize | `Resize` | Opens the Change Size dialog. |
| Replace | `Replace` | Opens the system picker and replaces the image. |
| Delete | `Delete` | Removes the image from the content. |

![.NET MAUI Rich Text Editor image alignment menu](images/image-customization-alignment-menu.png)

### Show or hide the quick toolbar

Set [ShowQuickToolbar](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_ShowQuickToolbar) to `false` to stop the quick toolbar from appearing. The image methods on the editor keep working.

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.ImageSettings>
        <richTextEditor:RichTextEditorImageSettings ShowQuickToolbar="False" />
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
        ShowQuickToolbar = false
    }
};

{% endhighlight %}
{% endtabs %}

### Choose the quick toolbar items

Add items to [ImageQuickToolbarItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_ImageQuickToolbarItems) to show only those items. The collection is empty by default, which means the editor shows the default items listed above. When you add items, they replace the defaults.

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor ShowToolbar="True">
    <richTextEditor:SfRichTextEditor.ImageSettings>
        <richTextEditor:RichTextEditorImageSettings>
            <richTextEditor:RichTextEditorImageSettings.ImageQuickToolbarItems>
                <richTextEditor:ImageToolBarItemCollection>
                    <richTextEditor:ImageToolbarItem Type="AltText" />
                    <richTextEditor:ImageToolbarItem Type="Caption" />
                    <richTextEditor:ImageToolbarItem Type="Separator" />
                    <richTextEditor:ImageToolbarItem Type="Resize" />
                    <richTextEditor:ImageToolbarItem Type="Delete" />
                </richTextEditor:ImageToolBarItemCollection>
            </richTextEditor:RichTextEditorImageSettings.ImageQuickToolbarItems>
        </richTextEditor:RichTextEditorImageSettings>
    </richTextEditor:SfRichTextEditor.ImageSettings>
</richTextEditor:SfRichTextEditor>

{% endhighlight %}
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

N> The items in `ImageQuickToolbarItems` also control the programmatic methods. A method runs only when its matching item is in the effective item list. For example, `SetImageWrap` does nothing if `Wrap` is not in the list. See [API reference](#api-reference) for the item that each method needs.

## Resize an image

### Resize with the Change Size dialog

Select the image and choose **Resize** in the quick toolbar. The **Change Size** dialog shows the current width and height in pixels. Edit the values and select **Update** to apply them, or select **Cancel** to close the dialog without a change.

![.NET MAUI Rich Text Editor image Change Size dialog](images/image-customization-resize-dialog.png)

The dialog accepts whole numbers only. It reads the limits from `RichTextEditorImageSettings`:

* The width cannot go below `MinWidth`, and the height cannot go below `MinHeight`. When these are `null`, the minimum is 8 pixels.
* The width cannot go above `MaxWidth`, and the height cannot go above `MaxHeight`. When these are `null`, there is no maximum.
* When `AlwaysPreserveAspectRatio` is `true`, changing one value recalculates the other from the image's proportions as the user types.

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

### Resize from code

Call [SetImageDimension](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_SetImageDimension_System_Nullable_System_Double__System_Nullable_System_Double__) with a width, a height, or both. Pass `null` for a value to leave that dimension unchanged.

N> `SetImageDimension` sends the values to the editor as given. The minimum, maximum, and aspect ratio settings apply to the **Change Size** dialog. Check the values in your code if you need the same limits.

{% tabs %}
{% highlight c# %}
// Set both dimensions.
await richTextEditor.SetImageDimension(width: 320, height: 200);

// Change only the width.
await richTextEditor.SetImageDimension(width: 480);

{% endhighlight %}
{% endtabs %}

## Align an image

The alignment menu offers Align Left, Align Center, and Align Right. Alignment and wrapping are related, because the editor stores the alignment as a combination of align and wrap values:

| `RichTextEditorImageAlignment` | Result |
|---|---|
| `Left` | Image floats to the left, and text wraps on its right. |
| `Center` | Image appears as a centered block. |
| `Right` | Image floats to the right, and text wraps on its left. |
| `None` | Removes the alignment. This value is not shown in the menu. |

Call [SetImageAlignment](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_SetImageAlignment_Syncfusion_Maui_RichTextEditor_RichTextEditorImageAlignment_) to align from code.

{% tabs %}
{% highlight c# %}
await richTextEditor.SetImageAlignment(RichTextEditorImageAlignment.Center);

{% endhighlight %}
{% endtabs %}

## Display mode and text wrapping

The **Display** menu has two options:

* **Inline** places the image inside a line of text, like a large character.
* **Break** places the image on its own block. This is the default for inserted images.

![.NET MAUI Rich Text Editor image text wrapping](images/image-customization-text-wrapping.png)

The **Wrap** menu has Wrap Left and Wrap Right. Wrap Left floats the image to the left and flows text on its right side. Wrap Right does the reverse. From code, call `SetImageWrap` with `RichTextEditorImageWrap.None` to remove wrapping.

{% tabs %}
{% highlight c# %}
// Float the image to the right and wrap text on its left.
await richTextEditor.SetImageWrap(RichTextEditorImageWrap.Right);

// Place the image inline with text.
await richTextEditor.SetImageDisplay(RichTextEditorImageDisplay.Inline);

// Place the image back on its own block.
await richTextEditor.SetImageDisplay(RichTextEditorImageDisplay.Block);

{% endhighlight %}
{% endtabs %}

N> Changing an image to `Inline` removes its caption, because only block images carry a caption.

## Add or remove a caption

Choose **Caption** in the quick toolbar to add a caption to the image. Choose **Caption** again to remove it.

From code, use `SetImageCaption` to add or change the caption, and `RemoveImageCaption` to remove it. If you pass `null` or an empty string to `SetImageCaption`, the editor adds a caption with its default placeholder text.

![.NET MAUI Rich Text Editor image caption](images/image-customization-caption.png)

{% tabs %}
{% highlight c# %}
await richTextEditor.SetImageCaption("Figure 1: Quarterly revenue");

await richTextEditor.RemoveImageCaption();

{% endhighlight %}
{% endtabs %}

## Alternative text

Choose **Alternative text** in the quick toolbar. The dialog shows the current text. Edit it and select **Update**. If you save an empty value, the editor removes the alt attribute from the image in the HTML output.

![.NET MAUI Rich Text Editor image alternative text dialog](images/image-customization-alt-text.png)

N> The alternative text dialog is available from the quick toolbar. The editor has no public method that sets alternative text directly. Read the current value with `GetSelectedImage`, which returns it in `RichTextEditorImageInfo.AltText`.

## Replace an image

Choose **Replace** in the quick toolbar to pick a new image. The editor keeps the position, size, alignment, and caption of the selected image and changes only its source.

The picker depends on the platform:

* Windows, Android, and iOS use the media picker.
* macOS (Mac Catalyst) uses the file picker and shows image files only. Enable the file access permission as described in [Image Insertion](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/image-insertion).

The picked image is stored as a base64 data URI in the content.

To replace the image from code, call `ReplaceImage`. It has two overloads:

* `ReplaceImage(RichTextEditorImageSource? newSource)` takes the same source object that `InsertImage` uses. The editor reads `Source` and converts it to base64. Other members of the object, such as `Width` and `Height`, are not applied.
* `ReplaceImage(string dataUri, string? altText = null)` takes a data URI or a remote URL. If you pass `altText`, the editor also sets the alternative text. If you pass `null`, the existing alternative text stays.

{% tabs %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

// Replace with an image from a URI.
await richTextEditor.ReplaceImage(new RichTextEditorImageSource
{
    Source = ImageSource.FromUri(new Uri("https://aka.ms/campus.jpg"))
});

// Replace with a data URI and set new alternative text.
await richTextEditor.ReplaceImage("data:image/png;base64,iVBORw0KGgo...", "Campus photo");

{% endhighlight %}
{% endtabs %}

## Delete an image

Choose **Delete** in the quick toolbar, or call `DeleteImage`. The editor removes the selected image from the content.

{% tabs %}
{% highlight c# %}
await richTextEditor.DeleteImage();

{% endhighlight %}
{% endtabs %}

## Read the selected image

[GetSelectedImage](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_GetSelectedImage) returns a `RichTextEditorImageInfo` for the selected image, or `null` when no image is selected.

{% tabs %}
{% highlight c# %}
RichTextEditorImageInfo? image = await richTextEditor.GetSelectedImage();
if (image != null)
{
    string summary = $"{image.Width} x {image.Height}, alt: {image.AltText}, caption: {image.CaptionText}";
}

{% endhighlight %}
{% endtabs %}

## React to image changes

The [ImageChanged](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ImageChanged) event fires after an image changes. `e.Action` is a string, and `e.ImageInfo` holds the state after the change.

The editor reports these `Action` values:

| Action | Raised when |
|---|---|
| `Resize` | The image size changes. |
| `Replace` | The image source changes. |
| `Alignment` | The alignment, wrap, or display mode changes. |
| `CaptionChanged` | A caption is added or edited. |
| `CaptionRemoved` | A caption is removed. |

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor x:Name="richTextEditor"
                                 ImageChanged="OnImageChanged" />

{% endhighlight %}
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

## API reference

### SfRichTextEditor members

* **[ImageSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ImageSettings)** Type: `RichTextEditorImageSettings` Default: a new `RichTextEditorImageSettings` with all defaults. Configures the quick toolbar and the resize limits. Setting it to `null` creates a new default instance.
* **[ImageChanged](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ImageChanged)** Type: `EventHandler<RichTextEditorImageChangedEventArgs>` Occurs after an image changes.
* **GetSelectedImage()** Returns `Task<RichTextEditorImageInfo?>`. Returns the selected image, or `null`. Does not depend on a quick toolbar item.
* **ReplaceImage(RichTextEditorImageSource? newSource)** Returns `Task`. Replaces the image source. Needs the `Replace` item.
* **ReplaceImage(string dataUri, string? altText = null)** Returns `Task`. Replaces the image source with a data URI or URL. Needs the `Replace` item.
* **SetImageAlignment(RichTextEditorImageAlignment alignment)** Returns `Task`. Needs the `Alignment` item.
* **SetImageDisplay(RichTextEditorImageDisplay display)** Returns `Task`. Needs the `Display` item.
* **SetImageWrap(RichTextEditorImageWrap wrap)** Returns `Task`. Needs the `Wrap` item.
* **SetImageDimension(double? width = null, double? height = null)** Returns `Task`. Needs the `Resize` item.
* **SetImageCaption(string caption)** Returns `Task`. Needs the `Caption` item.
* **RemoveImageCaption()** Returns `Task`. Needs the `Caption` item.
* **DeleteImage()** Returns `Task`. Needs the `Delete` item.

### RichTextEditorImageSettings properties

* **[ShowQuickToolbar](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_ShowQuickToolbar)** Type: `bool` Default: `true` Shows the quick toolbar when an image is selected.
* **[ImageQuickToolbarItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_ImageQuickToolbarItems)** Type: `ImageToolBarItemCollection` Default: empty collection (the editor then shows the default items) Items shown in the quick toolbar.
* **[MinWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_MinWidth)** Type: `double?` Default: `null` Minimum width in pixels in the Change Size dialog. When `null`, the minimum is 8.
* **[MaxWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_MaxWidth)** Type: `double?` Default: `null` Maximum width in pixels. When `null`, the width has no maximum.
* **[MinHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_MinHeight)** Type: `double?` Default: `null` Minimum height in pixels. When `null`, the minimum is 8.
* **[MaxHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_MaxHeight)** Type: `double?` Default: `null` Maximum height in pixels. When `null`, the height has no maximum.
* **[AlwaysPreserveAspectRatio](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_AlwaysPreserveAspectRatio)** Type: `bool` Default: `false` Keeps the width-to-height ratio while the user edits one value in the Change Size dialog.

### ImageToolbarItem

* **Type** Type: `ImageQuickToolbarItem` Identifies the item. `ImageToolBarItemCollection` holds a list of `ImageToolbarItem` objects.

### ImageQuickToolbarItem enum members

* `AltText` - Edit alternative text.
* `Caption` - Add or remove the caption.
* `Alignment` - Align left, center, or right.
* `Display` - Switch between inline and block.
* `Wrap` - Wrap text on the left or right.
* `Resize` - Open the Change Size dialog.
* `Replace` - Replace the image.
* `Delete` - Delete the image.
* `Separator` - Draw a divider.

### RichTextEditorImageAlignment enum members

* `Left`, `Center`, `Right`, `None`

### RichTextEditorImageDisplay enum members

* `Block` - The image sits on its own block. This is the default.
* `Inline` - The image sits inside a line of text.

### RichTextEditorImageWrap enum members

* `None` - No wrapping. This is the default.
* `Left` - The image floats left, and text wraps on its right.
* `Right` - The image floats right, and text wraps on its left.

### RichTextEditorImageInfo properties

All properties are read-only.

* **Source** Type: `string?` The image URL or data URI.
* **AltText** Type: `string?` The alternative text.
* **Title** Type: `string?` The title attribute.
* **Width** Type: `double?` Width in pixels. `null` when the editor did not report a value.
* **Height** Type: `double?` Height in pixels. `null` when the editor did not report a value.
* **Display** Type: `RichTextEditorImageDisplay` Default: `Block`.
* **Alignment** Type: `RichTextEditorImageAlignment` Default: `None`.
* **Wrap** Type: `RichTextEditorImageWrap` Default: `None`.
* **HasCaption** Type: `bool` Default: `false`.
* **CaptionText** Type: `string?` The caption text. `null` when there is no caption.
* **X**, **Y** Type: `double?` Top-left position of the image in the editor view, in pixels.
* **Indent** Type: `int` Default: `0` The indent level.

### RichTextEditorImageChangedEventArgs properties

* **Action** Type: `string` The kind of change. See the table in [React to image changes](#react-to-image-changes).
* **ImageInfo** Type: `RichTextEditorImageInfo` The image state after the change.

## Expected output

After you select an image, a quick toolbar with the configured items appears above or below the image. Choosing an action updates the image in place. Alignment, display, and wrap changes move the image and reflow the text around it. A caption appears with the image.

![.NET MAUI Rich Text Editor image customization](images/image-customization-overview.gif)

## User experience notes and limitations

* **Quick toolbar items:** The quick toolbar has no rotate action. The editor does not provide a public rotate API.
* **Change Size dialog on Windows and macOS:** The dialog opens as a 360 by 328 pop-up with **Cancel** and **Update** buttons in the footer.
* **Change Size dialog on Android and iOS:** The dialog fills the screen. A close icon appears in the header, and **Cancel** and **Update** appear below the entries.
* **Replace picker:** Windows, Android, and iOS use the media picker. macOS uses the file picker.
* **Image format after replace:** Replacing through the quick toolbar stores the new image as a base64 data URI.
* **Wrap and display:** Text wrapping is available for both block and inline images in the menu. Captions exist only on block images.
* **Single selection:** The quick toolbar and the programmatic methods act on one selected image at a time.
* **Theming:** The quick toolbar uses the colors from `ToolbarSettings`, such as `BackgroundColor` and `TextColor`. On iOS and macOS, it follows `EnableLiquidGlassEffect`.

## Best practices

* Set `MinWidth` and `MaxWidth` when your layout has a fixed width, so users cannot make an image wider than the page.
* Turn on `AlwaysPreserveAspectRatio` for photos to avoid stretched images.
* Remove items you do not need from the quick toolbar. A shorter toolbar is easier to use on small screens.
* Keep `AltText` in the quick toolbar when your content must be accessible, and ask authors to fill it in.
* Subscribe to `ImageChanged` when you must save or validate image changes as they happen.
* Call image methods only after the user selects an image. Use `GetSelectedImage` to check for a selection first.

## Related features

* [Image Insertion](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/image-insertion) explains how to insert images from the gallery, a stream, or a URI.
* [Toolbar](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/toolbar) explains how to customize the main toolbar, including the `Image` item.
* [Customization](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/customization) explains how to change the editor appearance.
* [Liquid Glass Effect](https://help.syncfusion.com/rich-text-editor-sdk/maui/rich-text-editor/liquid-glass-effect) explains the glass style on iOS and macOS.
