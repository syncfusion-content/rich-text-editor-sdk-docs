---
layout: post
title: Video in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to insert, upload, resize and configure playback of videos and use the video quick toolbar in the Angular Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Video in Angular Modern Rich Text Editor

Load `videoExtension`, which is also part of `standardExtension`, and add the `Video` toolbar item to let users insert videos.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert a video

Clicking **Video**, or pressing Ctrl + Alt + V (Cmd + Option + V on macOS), opens the Insert Video dialog. The user can browse for a file, drop a file on the dialog, or type a link. **Insert** is enabled when a file is chosen or the link is valid.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/video-insert-video/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/video-insert-video/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/video-insert-video" %}

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
editor.commands().video().insertVideo({ src: 'https://example.com/intro.mp4', width: 640 }).apply();
```

## Configure video settings

Use `videoSettings` to control which videos users can insert, how they are stored, displayed and played, and where they are uploaded.

| Property | Default | Description |
| --- | --- | --- |
| `allowedTypes` | `['.mp4', '.mov', '.wmv', '.avi', '.webm', '.ogv']` | File types users can insert |
| `maxFileSize` | `30000000` (30 MB) | Largest file size, in bytes |
| `saveFormat` | `'Blob'` | `'Blob'` or `'Base64'`, used when no upload URL is set |
| `display` | `'inline'` | Shows new videos inline or as a block |
| `dimension` | `width: 'auto'`, `height: 'auto'` | Default size and limits |
| `resize` | `true` | Lets users resize videos |
| `playback` | `controls: true`, others `false` | Default playback options |
| `uploadUrl`, `removeUrl`, `videoUrl` | `null` | Server endpoints, as for images |

```typescript
import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, videoExtension, RichTextEditorUIModel, VideoSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [videoSettings]='videoSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, videoExtension];

    public videoSettings: VideoSettingsModel = {
        maxFileSize: 50000000,
        uploadUrl: 'https://example.com/api/videos/upload',
        videoUrl: 'https://example.com/videos/',
        playback: { controls: true, muted: true }
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Video'] };
}
```

## Configure video playback

The **Playback Settings** item in the video quick toolbar opens a dialog with Controls, Autoplay, Loop and Muted for the selected video. The changes apply as one undo step.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
editor.commands().video().playback({ controls: true, autoplay: false, loop: true, muted: true }).apply();
```

## Edit videos with the video quick toolbar

Clicking a video selects it and opens the video quick toolbar: `Caption`, `Align`, `Display`, `WrapText`, `Dimension`, `Replace`, `PlaybackSettings` and `Remove`. `Replace` changes only the source and keeps the size, alignment, caption and playback options.

N> Dropping a video file directly into the editing area is not supported. Use the Insert Video dialog.

## See also

* [Images](./images)
* [Audio](./audio)
* [File upload events](./file-upload-events)
