---
layout: post
title: Image in .NET MAUI Rich Text Editor control | Syncfusion®
description: Learn how to insert images, how to customize images and the image quick toolbar in the Syncfusion® .NET MAUI Rich Text Editor (SfRichTextEditor) control.
platform: rich-text-editor-sdk
control: Rich Text Editor
documentation: ug
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Image in .NET MAUI Rich Text Editor

The [SfRichTextEditor](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html) supports inserting images (JPEG, PNG) into the content area and changing them after they are inserted. Images can be added by the end-user through the toolbar or programmatically from various sources like a stream or a file path. When the user selects an image, a quick toolbar appears next to it. The same actions are available from code.

## Image Insertion

### Enable File Access Permission

On MacCatalyst devices, you need to enable file access by adding the required permission in the platform specific `Entitlements.plist` file located under Platforms → MacCatalyst → Entitlements.plist in your .NET MAUI project, as illustrated in the following code snippet.

{% tabs %}
{% highlight C# tabtitle="Entitlements.plist" %}

<key>com.apple.security.files.user-selected.read-write</key>
<true/>

{% endhighlight %}
{% endtabs %}

### Insert an image using the default picker

When the user taps the image toolbar button, the [ImageRequested](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ImageRequested) event is triggered and the built-in image picker is launched automatically. No additional handling is required — the selected image is inserted into the editor content.

### Insert an image from a custom source

To override the default picker (for example, to insert an image from a URI, stream, or other custom source), set `e.IsHandled = true` in the `ImageRequested` handler, then call [InsertImage](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_InsertImage_Syncfusion_Maui_RichTextEditor_RichTextEditorImageSource_) with a [RichTextEditorImageSource](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSource.html). 

#### RichTextEditorImageSource properties

* **[Source](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSource.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSource_Source)** Type: `ImageSource?` Default: `null` The image to insert. Accepts a URI, stream, file path, or resource via ImageSource.

* **[ImageFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSource.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSource_ImageFormat)** Type: `RichTextEditorImageFormat` Default: `Default` Specifies how the image is embedded in the editor content, as a blob URL (Default) or as a base64 string (Base64).

* **[Width](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSource.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSource_Width)** Type: `double` Default: `-1` Width of the inserted image. A value of -1 uses the image's actual width.

* **[Height](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSource.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSource_Height)** Type: `double` Default: `-1` Height of the inserted image. A value of -1 uses the image's actual height.

#### [RichTextEditorImageFormat](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageFormat.html) enum members

* `Default` - Saves the image as a blob URL in the editor content.

* `Base64` - Saves the image as a base64-encoded string in the editor content.

The following example inserts an image from a remote URI:

{% tabs %}
{% highlight xaml %}
xmlns:richTextEditor="clr-namespace:Syncfusion.Maui.RichTextEditor;assembly=Syncfusion.Maui.RichTextEditor"

<richTextEditor:SfRichTextEditor x:Name="richTextEditor"
                      ShowToolbar="True"
                      ImageRequested="OnImageInserting"/>

{% endhighlight %}
{% highlight c# %}
using Syncfusion.Maui.RichTextEditor;

SfRichTextEditor richTextEditor = new SfRichTextEditor();
richTextEditor.ImageRequested += OnImageInserting;

private async void OnImageInserting(object sender, RichTextEditorImageRequestedEventArgs e)
{
    e.IsHandled = true;
    RichTextEditorImageSource richTextEditorImageSource = new();
    richTextEditorImageSource.ImageFormat = RichTextEditorImageFormat.Base64;
    richTextEditorImageSource.Source = ImageSource.FromUri(new Uri("https://aka.ms/campus.jpg"));
    richTextEditorImageSource.Width = 250;
    richTextEditorImageSource.Height = 100;
    richTextEditor.InsertImage(richTextEditorImageSource);
}

{% endhighlight %}
{% endtabs %}

![.NET MAUI Rich Text Editor image insertion image](images/richtexteditor-image-insertion.gif)

## Image Customization

![.NET MAUI Rich Text Editor image quick toolbar](images/image-customization-quick-toolbar.png)

N> Every programmatic image method works on the currently selected image. If no image is selected, the call does nothing.

## Image Properties

Use the [ImageSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ImageSettings) property of type [RichTextEditorImageSettings](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html) to show or hide the quick toolbar and to set the limits of the **Change Size** dialog.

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

* **[ShowQuickToolbar](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_ShowQuickToolbar)** Type: `bool` Default: `true` Shows the quick toolbar when an image is selected. The image methods keep working when it is `false`.
* **[ImageQuickToolbarItems](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_ImageQuickToolbarItems)** Type: `ImageToolBarItemCollection` Default: empty collection (the editor then shows the default items) Items shown in the quick toolbar.
* **[MinWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_MinWidth)** Type: `double?` Default: `null` Minimum width in pixels in the Change Size dialog. When `null`, the minimum is 8.
* **[MaxWidth](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_MaxWidth)** Type: `double?` Default: `null` Maximum width in pixels. When `null`, the width has no maximum.
* **[MinHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_MinHeight)** Type: `double?` Default: `null` Minimum height in pixels. When `null`, the minimum is 8.
* **[MaxHeight](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_MaxHeight)** Type: `double?` Default: `null` Maximum height in pixels. When `null`, the height has no maximum.
* **[AlwaysPreserveAspectRatio](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageSettings.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageSettings_AlwaysPreserveAspectRatio)** Type: `bool` Default: `false` Keeps the width-to-height ratio while the user edits one value in the Change Size dialog.

N> The Change Size dialog accepts whole numbers only. `SetImageDimension` sends the values to the editor as given, so the limits above do not apply to it.

## Image Quick Toolbar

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

## Image APIs

* **[GetSelectedImage()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_GetSelectedImage)** Returns `Task<RichTextEditorImageInfo?>`. Returns the selected image, or `null`. Does not depend on a quick toolbar item.
* **[SetImageDimension(double? width = null, double? height = null)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_SetImageDimension_System_Nullable_System_Double__System_Nullable_System_Double__)** Returns `Task`. Pass `null` to leave a dimension unchanged. Needs the `Resize` item.
* **[SetImageAlignment(RichTextEditorImageAlignment alignment)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_SetImageAlignment_Syncfusion_Maui_RichTextEditor_RichTextEditorImageAlignment_)** Returns `Task`. Needs the `Alignment` item.
* **[SetImageDisplay(RichTextEditorImageDisplay display)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_SetImageDisplay_Syncfusion_Maui_RichTextEditor_RichTextEditorImageDisplay_)** Returns `Task`. Needs the `Display` item. Setting `Inline` removes the caption, because only block images carry a caption.
* **[SetImageWrap(RichTextEditorImageWrap wrap)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_SetImageWrap_Syncfusion_Maui_RichTextEditor_RichTextEditorImageWrap_)** Returns `Task`. Needs the `Wrap` item.
* **[SetImageCaption(string caption)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_SetImageCaption_System_String_)** Returns `Task`. Adds or changes the caption. A `null` or empty string adds a caption with the default placeholder text. Needs the `Caption` item.
* **[RemoveImageCaption()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_RemoveImageCaption)** Returns `Task`. Needs the `Caption` item.
* **[ReplaceImage(RichTextEditorImageSource? newSource)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ReplaceImage_Syncfusion_Maui_RichTextEditor_RichTextEditorImageSource_)** Returns `Task`. Replaces the image source and keeps size, alignment, and caption. Only `Source` is used. Needs the `Replace` item.
* **[ReplaceImage(string dataUri, string? altText = null)](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ReplaceImage_System_String_System_String_)** Returns `Task`. Replaces the image source with a data URI or URL. A non-null `altText` also sets the alternative text. Needs the `Replace` item.
* **[DeleteImage()](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_DeleteImage)** Returns `Task`. Removes the selected image. Needs the `Delete` item.

{% tabs %}
{% highlight c# %}
await richTextEditor.SetImageDimension(width: 320, height: 200);
await richTextEditor.SetImageAlignment(RichTextEditorImageAlignment.Center);
await richTextEditor.SetImageWrap(RichTextEditorImageWrap.Right);
await richTextEditor.SetImageCaption("Figure 1: Quarterly revenue");

{% endhighlight %}
{% endtabs %}

![.NET MAUI Rich Text Editor image text wrapping](images/image-customization-text-wrapping.png)

## Image Events

The `ImageRequested` event is described in [Image Insertion](#image-insertion). The [ImageChanged](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ImageChanged) event fires after an image changes. `e.Action` is a string, and `e.ImageInfo` holds the state after the change.

* **[ImageChanged](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.SfRichTextEditor.html#Syncfusion_Maui_RichTextEditor_SfRichTextEditor_ImageChanged)** Type: `EventHandler<RichTextEditorImageChangedEventArgs>` Occurs after an image changes.
* **[Action](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageChangedEventArgs.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageChangedEventArgs_Action)** Type: `string` One of `Resize`, `Replace`, `Alignment` (alignment, wrap, or display change), `CaptionChanged`, or `CaptionRemoved`.
* **[ImageInfo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageChangedEventArgs.html#Syncfusion_Maui_RichTextEditor_RichTextEditorImageChangedEventArgs_ImageInfo)** Type: [RichTextEditorImageInfo](https://help.syncfusion.com/cr/maui/Syncfusion.Maui.RichTextEditor.RichTextEditorImageInfo.html) The image state after the change.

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
