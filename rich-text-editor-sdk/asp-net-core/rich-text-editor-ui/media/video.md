---
layout: post
title: Video in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to insert, upload, resize and configure playback of videos and use the video quick toolbar in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Video in ASP.NET Core Modern Rich Text Editor

Load `EditorExtension.Video`, which is also part of `EditorExtension.Standard`, and add the `Video` toolbar item to let users insert videos.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert a video

Clicking **Video**, or pressing Ctrl + Alt + V (Cmd + Option + V on macOS), opens the Insert Video dialog. The user can browse for a file, drop a file on the dialog, or type a link. **Insert** is enabled when a file is chosen or the link is valid.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/video-insert-video/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/video-insert-video/controller.cs %}
{% endhighlight %}
{% endtabs %}

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().video().insertVideo({ src: 'https://example.com/intro.mp4', width: 640 }).apply();
```

## Configure video settings

Use [VideoSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVideoSettingsBuilder.html) to control which videos users can insert, how they are stored, displayed and played, and where they are uploaded.

| Property | Default | Description |
| --- | --- | --- |
| [AllowedTypes](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVideoSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIVideoSettingsBuilder_AllowedTypes_) | `['.mp4', '.mov', '.wmv', '.avi', '.webm', '.ogv']` | File types users can insert |
| [MaxFileSize](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVideoSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIVideoSettingsBuilder_MaxFileSize_) | `30000000` (30 MB) | Largest file size, in bytes |
| `SaveFormat` | `'Blob'` | `'Blob'` or `'Base64'`, used when no upload URL is set |
| `Display` | `'inline'` | Shows new videos inline or as a block |
| `Dimension` | `width: 'auto'`, `height: 'auto'` | Default size and limits |
| `Resize` | `true` | Lets users resize videos |
| `Playback` | `controls: true`, others `false` | Default playback options |
| [UploadUrl](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVideoSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIVideoSettingsBuilder_UploadUrl_), [RemoveUrl](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVideoSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIVideoSettingsBuilder_RemoveUrl_), `VideoUrl` | `null` | Server endpoints, as for images |

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Basic, EditorExtension.Video })">
    <e-richtexteditorui-videosettings maxFileSize="50000000" uploadUrl="https://example.com/api/videos/upload" videoUrl="https://example.com/videos/" playback="@(new { controls = true, muted = true })"></e-richtexteditorui-videosettings>
    <e-richtexteditorui-toolbarsettings items="@(new string[] { "Video" })"></e-richtexteditorui-toolbarsettings>
</ejs-richtexteditorui>
```

## Configure video playback

The **Playback Settings** item in the video quick toolbar opens a dialog with Controls, Autoplay, Loop and Muted for the selected video. The changes apply as one undo step.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().video().playback({ controls: true, autoplay: false, loop: true, muted: true }).apply();
```

## Edit videos with the video quick toolbar

Clicking a video selects it and opens the video quick toolbar: `Caption`, `Align`, `Display`, `WrapText`, `Dimension`, `Replace`, `PlaybackSettings` and `Remove`. `Replace` changes only the source and keeps the size, alignment, caption and playback options.

N> Dropping a video file directly into the editing area is not supported. Use the Insert Video dialog.

## See also

* [Images](./images)
* [Audio](./audio)
* [File upload events](./file-upload-events)
