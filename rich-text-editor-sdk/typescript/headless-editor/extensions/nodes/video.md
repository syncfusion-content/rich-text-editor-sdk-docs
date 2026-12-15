---
layout: post
title: Video in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Video extension in the TypeScript Headless Editor, including source types, playback options, layout, captions, resizing, and file upload.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Video in TypeScript Headless Editor

The `videoExtension` registers the `video` block node and the `videoInline` inline node. A block video renders as a `<figure>` that holds a `<video>` or `<iframe>` element and an optional `<figcaption>`. An inline video renders the `<video>` or `<iframe>` element directly in the text flow.

The extension plays local or remote files with an HTML5 `<video>` element. It embeds YouTube videos in an `<iframe>`. Vimeo and Twitch are supported source types, but they are not enabled by default.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, videoExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [videoExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Node attributes

The `video` and `videoInline` nodes share the following attributes. The block node also has an `indent` attribute. The inline node has no `indent`, and its `display` defaults to `inline`.

| Attribute | Description | Default |
|-----------|-------------|---------|
| `src` | Video URL. For an embedded source, `src` is the watch URL. | `''` |
| `sourceType` | Source type: `html5`, `youtube`, `vimeo`, or `twitch`. | `'html5'` |
| `start` | Start time in seconds. Used by YouTube videos. | `0` |
| `title` | Accessible name of the video. | `''` |
| `width` | Width in pixels. | `null` |
| `height` | Height in pixels. | `null` |
| `display` | Display mode: `block` or `inline`. | `'block'` (`'inline'` for `videoInline`) |
| `align` | Horizontal alignment: `left`, `center`, `right`, or `none`. | `'none'` |
| `wrap` | Text wrapping: `left`, `right`, or `none`. | `'none'` |
| `caption` | Whether the video has an editable caption. | `false` |
| `controls` | Show the player controls. | `true` |
| `autoplay` | Start playing automatically, subject to browser policy. | `false` |
| `loop` | Loop the video. | `false` |
| `muted` | Start muted. | `false` |
| `attributes` | Custom attributes stored as a JSON string. Only `data-*`, `aria-*`, and `class` are kept. | `''` |

## Configure the extension

Use `.configure()` to set options:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `htmlAttributes` | `Record<string, string>` | `{}` | Static HTML attributes merged onto every rendered `<video>` element. |
| `display` | `'block' \| 'inline'` | `'block'` | Default display mode for newly inserted videos. |
| `align` | `'left' \| 'center' \| 'right' \| 'none'` | `'none'` | Default horizontal alignment for newly inserted videos. |
| `wrap` | `'left' \| 'right' \| 'none'` | `'none'` | Default text wrapping for newly inserted videos. |
| `preload` | `'none' \| 'metadata' \| 'auto'` | `'metadata'` | Default `preload` value for HTML5 videos. |
| `sourceTypes` | `ReadonlyArray<string>` | `['html5', 'youtube']` | Source types that can be inserted or switched to. Videos already in a document keep rendering their stored source type. |
| `resize` | `VideoResizeOptions \| false` | `{ enabled: true, alwaysPreserveAspectRatio: true }` | Resize handle behavior. Set to `false` to turn resizing off. |
| `addNodeView` | `() => Record<string, VideoUINodeViewFactory>` | Not set | Supplies custom UI, such as an upload progress badge, for rendered videos. |

```ts
import { HeadlessEditor, videoExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        videoExtension.configure({
            preload: 'none',
            sourceTypes: ['html5', 'youtube', 'vimeo'],
            htmlAttributes: { class: 'my-video' }
        })
    ]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

### Resize options

The `resize` option accepts these properties:

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `enabled` | `boolean` | Required | Turns the resize handles on or off. |
| `directions` | `Array<'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'>` | All four corners | Handles to show. |
| `minWidth` | `number` | `8` | Minimum width in pixels. |
| `minHeight` | `number` | `8` | Minimum height in pixels. |
| `alwaysPreserveAspectRatio` | `boolean` | Not set | Keeps the aspect ratio during a resize when `true`. |

```ts
videoExtension.configure({
    resize: {
        enabled: true,
        directions: ['bottom-right'],
        minWidth: 160,
        minHeight: 90,
        alwaysPreserveAspectRatio: true
    }
});
```

## Source types and URL validation

The extension reads the source type from the URL. A pasted URL decides whether the video is HTML5 or embedded, so a forged `data-*` attribute cannot change what is embedded.

| Source type | Accepted URLs |
|-------------|---------------|
| `html5` | `http:`, `https:`, and `blob:` URLs, and relative paths. A URL that starts with `//` is rejected. |
| `youtube` | Hosts `youtube.com`, `www.youtube.com`, `m.youtube.com`, `music.youtube.com`, `youtu.be`, `youtube-nocookie.com`, and `www.youtube-nocookie.com`. The video ID must be 11 characters. |
| `vimeo` | Hosts `vimeo.com`, `www.vimeo.com`, and `player.vimeo.com` with a numeric ID. |
| `twitch` | Hosts `twitch.tv`, `www.twitch.tv`, `player.twitch.tv`, and `clips.twitch.tv` with a numeric video ID. |

A URL that fails these checks makes `insertVideo` and `updateVideo` return `false`. The `sourceType` you pass to `insertVideo` must match the type detected from `src`. Otherwise the insert is rejected.

A pasted YouTube URL can carry playback options. The extension reads `autoplay`, `loop`, `mute`, `controls`, and `start` or `t` (for example `?t=30` or `?t=1h2m3s`). Values you pass in the payload override values from the URL.

Playback options differ by source type:

| Source type | Supported options |
|-------------|-------------------|
| `html5` | `controls`, `autoplay`, `loop`, `muted` |
| `youtube` | `controls`, `autoplay`, `loop`, `muted`, `start` |
| `vimeo` | `controls`, `autoplay`, `loop`, `muted` |
| `twitch` | `autoplay`, `muted` |

## Commands

All commands act on the selected video, except `insertVideo`. A command returns `false` when it cannot run, for example when no video is selected.

### Insert and remove

| Command | Description |
|---------|-------------|
| `insertVideo(payload)` | Inserts a video. Accepts one `InsertVideoPayload` or an array of payloads. |
| `removeVideo()` | Removes the selected video. |
| `updateVideo(payload)` | Changes `src`, `title`, or `attributes` of the selected video. Only the properties you pass change. When you pass `src`, the source type is derived from it again. |

The `insertVideo` payload has these properties:

| Property | Type | Description |
|----------|------|-------------|
| `src` | `string` | Required. Video URL. |
| `sourceType` | `string` | Required. Must match the type detected from `src`. |
| `title` | `string` | Accessible name. |
| `display` | `'block' \| 'inline'` | Display mode. Defaults to `'block'`. |
| `align` | `'left' \| 'center' \| 'right' \| 'none'` | Alignment. Defaults to `'none'`. |
| `wrap` | `'left' \| 'right' \| 'none'` | Text wrapping. Defaults to `'none'`. |
| `width`, `height` | `number` | Initial size in pixels. |
| `caption` | `string \| boolean` | Caption text. A non-empty string turns the caption on. Block videos only. |
| `controls`, `autoplay`, `loop`, `muted` | `boolean` | Playback flags. |
| `start` | `number` | Start time in seconds for sources that support it. |
| `attributes` | `Record<string, string>` | Custom attributes. Only `data-*`, `aria-*`, and `class` are kept. |

```ts
// Insert an HTML5 video with a caption
editor.commands.insertVideo({
    src: 'https://example.com/media/intro.mp4',
    sourceType: 'html5',
    title: 'Product introduction',
    caption: 'Product introduction',
    controls: true
});

// Embed a YouTube video that starts at 30 seconds
editor.commands.insertVideo({
    src: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
    sourceType: 'youtube',
    start: 30
});

// Change the source and title of the selected video
editor.commands.updateVideo({ src: 'https://example.com/media/intro-v2.mp4', title: 'Updated title' });

// Remove the selected video
editor.commands.removeVideo();
```

When a block video is inserted at the end of the document, the command adds an empty paragraph after it so the cursor has a place to go.

### Layout and dimension

| Command | Description |
|---------|-------------|
| `setVideoDimension({ width, height })` | Sets the width and height in pixels. Pass only the property you want to change. |
| `setVideoAlign({ align })` | Sets alignment to `left`, `center`, `right`, or `none`. Resets `wrap` to `none`. |
| `setVideoWrap({ wrap })` | Sets wrapping to `left`, `right`, or `none`. A value other than `none` resets `align` to `none`. |
| `setVideoDisplay({ display })` | Converts the selected video to `block` or `inline`. Converting to inline resets the caption and floating layout. |

```ts
editor.commands.setVideoDimension({ width: 640, height: 360 });
editor.commands.setVideoAlign({ align: 'center' });
editor.commands.setVideoWrap({ wrap: 'left' });
editor.commands.setVideoDisplay({ display: 'inline' });
```

### Playback options

`updateVideoPlaybackOptions` changes `controls`, `autoplay`, `loop`, `muted`, and `start` on the selected video. Pass `null` for a property to restore its default. The command returns `false` if any property is not supported by the video's source type, for example `start` on an HTML5 video.

```ts
editor.commands.updateVideoPlaybackOptions({ autoplay: true, muted: true });
```

### Captions

`toggleVideoCaption` adds a caption to the selected video, or removes it if one exists. Pass `caption` to seed the text when you add it. If you do not, the text is `Insert caption`. When the selected video is inline, the command converts it to a block video first, because only block videos hold captions.

```ts
editor.commands.toggleVideoCaption({ caption: 'Figure 1' });
```

## Keyboard shortcuts

The Video extension does not register keyboard shortcuts for formatting. It does handle these keys:

| Action | Key |
|--------|-----|
| Leave a captioned video and move to the next block. | <kbd>Enter</kbd> inside the caption |

Clicking a video selects it. Clicking inside the caption keeps normal text editing.

## Resize events

When `resize.enabled` is `true`, the extension publishes these events while the user drags a handle:

| Event | Payload |
|-------|---------|
| `resizeStart` | `element`, `nodeType`, `currentWidth`, `currentHeight`, `cancel`. Set `cancel` to `true` to stop the resize. |
| `resizing` | `element`, `nodeType`, `originalWidth`, `originalHeight`, `currentWidth`, `currentHeight`. |
| `resizeStop` | `element`, `nodeType`, `originalWidth`, `originalHeight`, `currentWidth`, `currentHeight`. |

`nodeType` is `video` or `videoInline`. When the drag ends, the extension calls `setVideoDimension` with the rounded size. The resize does not start when the editor is read-only.

```ts
editor.on('resizeStop', (payload) => {
    console.log(payload.nodeType, payload.currentWidth, payload.currentHeight);
});
```

## Upload video files

Pasting a video file follows two paths:

* If you registered a file upload handler with `editor.setFileUploadHandler()`, the file goes through the shared upload pipeline. The editor inserts a video with a temporary source, uploads the file in the background, and shows progress.
* If no upload handler is registered, the editor inserts a block video whose `src` is a `blob:` URL created from the file.

See [File operations](../../file-handler.md) for the upload handler, progress, and cancellation. The [Image](./image.md) page describes the same pipeline for images.

### Show upload progress

Use `addNodeView` to attach your own progress UI to block videos. The factory returns a `dom` element, an optional `placement` (`'top-right'`), and an optional `onUploadState` callback that receives upload state changes.

```ts
import { HeadlessEditor, videoExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        videoExtension.configure({
            addNodeView: () => ({
                video: () => {
                    const dom = document.createElement('div');
                    dom.className = 'upload-badge';
                    return {
                        dom,
                        placement: 'top-right',
                        onUploadState: (state) => {
                            dom.textContent = String(state.status);
                        }
                    };
                }
            })
        })
    ]
});
```

The factory is called only for block videos (the `video` key). The extension sets `contenteditable="false"` on the returned element.

## Related topics

* [Image](./image.md)
* [Audio](./audio.md)
* [File operations](../../file-handler.md)
