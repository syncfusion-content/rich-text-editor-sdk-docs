---
layout: post
title: Audio in Vue Modern Rich Text Editor | Syncfusion
description: Learn how to insert and upload audio, configure playback and use the audio quick toolbar in the Vue Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Audio in Vue Modern Rich Text Editor

Load `audioExtension`, which is also part of `standardExtension`, and add the `Audio` toolbar item to let users insert audio players.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert audio

Clicking **Audio**, or pressing Ctrl + Shift + A (Cmd + Shift + A on macOS), opens the Insert Audio dialog. The user can browse for a file, drop a file on the dialog, or type a link.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/audio-insert-audio/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/audio-insert-audio/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/audio-insert-audio" %}

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.commands().audio().insertAudio({ src: 'https://example.com/podcast.mp3' }).apply();
```

## Configure audio settings

Use `audioSettings` to control which audio files users can insert, how they are stored and displayed, and where they are uploaded.

| Property | Default | Description |
| --- | --- | --- |
| `allowedTypes` | `['.wav', '.mp3', '.m4a', '.wma']` | File types users can insert |
| `maxFileSize` | `30000000` (30 MB) | Largest file size, in bytes |
| `saveFormat` | `'Blob'` | `'Blob'` or `'Base64'`, used when no upload URL is set |
| `layoutOption` | `'Inline'` | Shows new audio `'Inline'` or as a block (`'Break'`) |
| `playback` | All `false` | Default `autoplay`, `loop` and `muted` options |
| `uploadUrl`, `removeUrl`, `audioUrl` | `null` | Server endpoints, as for images |

```html
<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :audioSettings="audioSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, audioExtension, basicExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, audioExtension];

const audioSettings = {
    layoutOption: 'Break',
    uploadUrl: 'https://example.com/api/audio/upload',
    audioUrl: 'https://example.com/audio/'
};

const toolbarSettings = { items: ['Audio'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
```

## Configure audio playback

The **Playback Settings** item in the audio quick toolbar opens a dialog with Autoplay, Loop and Muted for the selected audio.

```javascript
// `editor` is the RichTextEditorUI instance (`this.$refs.editor.ej2Instances`) created earlier on this page.
editor.commands().audio().playback({ autoplay: false, loop: true, muted: false }).apply();
```

## Edit audio with the audio quick toolbar

Clicking an audio player selects it and opens the audio quick toolbar: `Caption`, `Align`, `Display`, `WrapText`, `Replace`, `PlaybackSettings` and `Remove`.

## See also

* [Video](./video)
* [File upload events](./file-upload-events)
