---
layout: post
title: Audio in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to insert and upload audio, configure playback and use the audio quick toolbar in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Audio in ASP.NET Core Modern Rich Text Editor

Load `EditorExtension.Audio`, which is also part of `EditorExtension.Standard`, and add the `Audio` toolbar item to let users insert audio players.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert audio

Clicking **Audio**, or pressing Ctrl + Shift + A (Cmd + Shift + A on macOS), opens the Insert Audio dialog. The user can browse for a file, drop a file on the dialog, or type a link.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/audio-insert-audio/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/audio-insert-audio/controller.cs %}
{% endhighlight %}
{% endtabs %}

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().audio().insertAudio({ src: 'https://example.com/podcast.mp3' }).apply();
```

## Configure audio settings

Use [AudioSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIAudioSettingsBuilder.html) to control which audio files users can insert, how they are stored and displayed, and where they are uploaded.

| Property | Default | Description |
| --- | --- | --- |
| [AllowedTypes](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIAudioSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIAudioSettingsBuilder_AllowedTypes_) | `['.wav', '.mp3', '.m4a', '.wma']` | File types users can insert |
| [MaxFileSize](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIAudioSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIAudioSettingsBuilder_MaxFileSize_) | `30000000` (30 MB) | Largest file size, in bytes |
| `SaveFormat` | `'Blob'` | `'Blob'` or `'Base64'`, used when no upload URL is set |
| `LayoutOption` | `'Inline'` | Shows new audio `'Inline'` or as a block (`'Break'`) |
| `Playback` | All `false` | Default `autoplay`, `loop` and `muted` options |
| [UploadUrl](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIAudioSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIAudioSettingsBuilder_UploadUrl_), [RemoveUrl](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIAudioSettingsBuilder.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIAudioSettingsBuilder_RemoveUrl_), `AudioUrl` | `null` | Server endpoints, as for images |

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Basic, EditorExtension.Audio })">
    <e-richtexteditorui-audiosettings layoutOption="Break" uploadUrl="https://example.com/api/audio/upload" audioUrl="https://example.com/audio/"></e-richtexteditorui-audiosettings>
    <e-richtexteditorui-toolbarsettings items="@(new string[] { "Audio" })"></e-richtexteditorui-toolbarsettings>
</ejs-richtexteditorui>
```

## Configure audio playback

The **Playback Settings** item in the audio quick toolbar opens a dialog with Autoplay, Loop and Muted for the selected audio.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.commands().audio().playback({ autoplay: false, loop: true, muted: false }).apply();
```

## Edit audio with the audio quick toolbar

Clicking an audio player selects it and opens the audio quick toolbar: `Caption`, `Align`, `Display`, `WrapText`, `Replace`, `PlaybackSettings` and `Remove`.

## See also

* [Video](./video)
* [File upload events](./file-upload-events)
