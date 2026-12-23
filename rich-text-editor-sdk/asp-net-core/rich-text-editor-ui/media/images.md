---
layout: post
title: Images in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to insert, upload, resize, align and caption images and use the image quick toolbar in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Images in ASP.NET Core Modern Rich Text Editor

Load `EditorExtension.Image`, which is also part of `EditorExtension.Standard`, and add the `Image` toolbar item to let users insert images.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert an image

Clicking **Image**, or pressing Ctrl + Shift + I (Cmd + Shift + I on macOS), opens the Insert Image dialog. The user can browse for a file, drop a file on the dialog, or type a web address.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/images-insert-image/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/images-insert-image/controller.cs %}
{% endhighlight %}
{% endtabs %}

Users can also drag image files into the editor, paste images from the clipboard, or choose **Image** in the slash command popup.

To insert an image from code:

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().image().insertImage({ src: 'https://example.com/photo.jpg', alt: 'Team photo', width: 400 }).apply();
```

## Configure image settings

Use [ImageSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettingsBuilder.html) to control which images users can insert, how they are stored and how they are displayed.

| Property | Default | Description |
| --- | --- | --- |
| [AllowedTypes](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIImageSettingsBuilder_AllowedTypes_) | `['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp']` | File types users can insert |
| [MaxFileSize](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIImageSettingsBuilder_MaxFileSize_) | `30000000` (30 MB) | Largest file size, in bytes |
| `SaveFormat` | `'Blob'` | How local images are stored when no upload URL is set: `'Blob'` (object URL) or `'Base64'` (data URI) |
| `Display` | `'inline'` | Shows new images `'inline'` with the text or as a block (`'break'`) |
| `Dimension` | `width: 'auto'`, `height: 'auto'` | Default `width`, `height` and their `min` and `max` limits |
| `Resize` | `true` | Lets users resize images with the handles |
| [UploadUrl](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIImageSettingsBuilder_UploadUrl_), [RemoveUrl](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIImageSettingsBuilder_RemoveUrl_), [ImageUrl](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIImageSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIImageSettingsBuilder_ImageUrl_) | `null` | Server endpoints. See below |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/images-configure-image-settings/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/images-configure-image-settings/controller.cs %}
{% endhighlight %}
{% endtabs %}

N> When you change `Dimension` at runtime, assign the whole object.

## Upload images to a server

Set `UploadUrl` to the endpoint that receives image files by POST request. Set `ImageUrl` to the base address the editor uses to build the image source from the file name the server returns. Set `RemoveUrl` to the endpoint that deletes an uploaded image when the user removes or replaces it.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Basic, EditorExtension.Image })">
    <e-richtexteditorui-imagesettings uploadUrl="https://example.com/api/images/upload" removeUrl="https://example.com/api/images/remove" imageUrl="https://example.com/uploads/"></e-richtexteditorui-imagesettings>
    <e-richtexteditorui-toolbarsettings items="@(new string[] { "Image" })"></e-richtexteditorui-toolbarsettings>
</ejs-richtexteditorui>
```

The editor shows the upload progress on the image while the file uploads. Use the [file upload events](./file-upload-events) to add authentication headers, track progress or handle errors.

## Edit images with the image quick toolbar

Clicking an image selects it and opens the image quick toolbar:

| Item | Action |
| --- | --- |
| `AltText` | Sets the alternative text read by screen readers |
| `Caption` | Adds or removes a caption below the image |
| `Align` | Aligns the image left, center or right |
| `Display` | Shows the image inline or as a block |
| `WrapText` | Wraps text to the left or right of the image |
| `Dimension` | Opens a dialog to set the width and height |
| `Replace` | Replaces the image with another file or address |
| `Remove` | Deletes the image |

Users can also drag the resize handles of a selected image when `Resize` is `true`. To change the quick toolbar items, set `QuickToolbarSettings.Image`.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().image().altText('Team photo').apply();
editor.commands().image().align('center').apply();
editor.commands().image().dimension(320, 240).apply();
```

## See also

* [File upload events](./file-upload-events)
* [Video](./video)
* [Paste cleanup](../paste-cleanup)
* [Quick toolbar](../quick-toolbar)
