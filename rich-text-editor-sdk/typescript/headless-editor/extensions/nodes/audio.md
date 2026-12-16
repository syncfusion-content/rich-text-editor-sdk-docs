---
layout: post
title: Audio in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Audio extension in the TypeScript Headless Editor, including playback options, display modes, captions, save format, and file upload.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Audio in TypeScript Headless Editor

The `audioExtension` registers the `audio` block node and the `audioInline` inline node. A block audio renders as a `<figure>` that holds an audio player and an optional `<figcaption>`. An inline audio renders the player directly in the text flow.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, basicExtensions, audioExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [basicExtensions, audioExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Node attributes

The `audio` and `audioInline` nodes share the following attributes. The `display` default is `inline` for `audioInline`.

| Attribute | Description | Default |
|-----------|-------------|---------|
| `src` | Audio URL. | `''` |
| `title` | Accessible name of the audio. | `''` |
| `start` | Start time in seconds. | `0` |
| `display` | Display mode: `block` or `inline`. | `'block'` (`'inline'` for `audioInline`) |
| `align` | Horizontal alignment: `left`, `center`, `right`, or `none`. | `'none'` |
| `wrap` | Text wrapping: `left`, `right`, or `none`. | `'none'` |
| `caption` | Whether the audio has an editable caption. | `false` |
| `controls` | Show the player controls. | `true` |
| `autoplay` | Start playing automatically, subject to browser policy. | `false` |
| `loop` | Loop the audio. | `false` |
| `muted` | Start muted. | `false` |
| `preload` | Buffering behavior: `none`, `metadata`, or `auto`. | `'metadata'` |

## Configure the extension

Use `.configure()` to set options:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `allowBase64` | `boolean` | `true` | Accept `data:audio/*;base64` sources. When `false`, these sources are rejected. |
| `saveFormat` | `'blob' \| 'base64'` | `'blob'` | Format of a local audio file that is pasted or dropped. `base64` takes effect only when `allowBase64` is also `true`. |
| `display` | `'block' \| 'inline'` | `'block'` | Default display mode for newly inserted audio. |
| `align` | `'left' \| 'center' \| 'right' \| 'none'` | `'none'` | Default alignment for newly inserted audio. |
| `wrap` | `'left' \| 'right' \| 'none'` | `'none'` | Default text wrapping for newly inserted audio. |
| `addNodeView` | `() => Record<string, AudioUINodeViewFactory>` | Not set | Supplies custom UI, such as an upload progress badge, for rendered audio. |

One more option sets the default buffering behavior (`none`, `metadata`, or `auto`, default `metadata`) for newly inserted audio. It has the same name as the matching node attribute. The example sets it to `none`.

```ts
import { HeadlessEditor, basicExtensions, audioExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        basicExtensions,
        audioExtension.configure({
            allowBase64: false,
            display: 'inline',
            preload: 'none'
        })
    ]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

### Read the effective options

The extension stores the options it applies in `editor.storage.audio`:

| Property | Description |
|----------|-------------|
| `allowBase64` | The effective `allowBase64` option. |
| `saveFormat` | The effective save format. It is `base64` only when `saveFormat` is `base64` and `allowBase64` is on. Otherwise it is `blob`. |

```ts
import type { AudioStorage } from '@syncfusion/ej2-headless-editor';

const storage = editor.storage.audio as AudioStorage;
console.log(storage.saveFormat);
```

## Source validation

An audio source is accepted when it is one of these:

* An `http:`, `https:`, or `blob:` URL.
* A relative path. A URL that starts with `//` is rejected.
* A `data:audio/*;base64,` URL, only when `allowBase64` is `true`.

Any other scheme is rejected. `insertAudio` and `updateAudio` return `false` for a rejected source.

A source can end with `#t=<seconds>`. The extension removes the fragment from `src` and stores the number in `start`. An explicit `start` in the `insertAudio` payload takes priority over the fragment.

## Commands

All commands act on the selected audio, except `insertAudio`. A command returns `false` when it cannot run, for example when no audio is selected.

### Insert and remove

| Command | Description |
|---------|-------------|
| `insertAudio(payload)` | Inserts audio. Accepts one `InsertAudioPayload` or an array of payloads. |
| `removeAudio()` | Removes the selected audio. |
| `updateAudio(payload)` | Changes `src` or `title` of the selected audio. Only the properties you pass change. |

The `insertAudio` payload has these properties:

| Property | Type | Description |
|----------|------|-------------|
| `src` | `string` | Required. Audio URL. |
| `title` | `string` | Accessible name. |
| `display` | `'block' \| 'inline'` | Display mode. Defaults to the `display` option. |
| `align` | `'left' \| 'center' \| 'right' \| 'none'` | Alignment. Defaults to the `align` option. |
| `wrap` | `'left' \| 'right' \| 'none'` | Text wrapping. Defaults to the `wrap` option. |
| `caption` | `string` | Caption text. A non-empty string turns the caption on. Block audio only. |
| `controls`, `autoplay`, `loop`, `muted` | `boolean` | Playback flags. |
| `preload` | `'none' \| 'metadata' \| 'auto'` | Buffering behavior. Defaults to the option of the same name. |
| `start` | `number` | Start time in seconds. |

```ts
// Insert a block audio with a caption
editor.commands.insertAudio({
    src: 'https://example.com/media/podcast.mp3',
    title: 'Episode 1',
    caption: 'Episode 1'
});

// Change the source and title of the selected audio
editor.commands.updateAudio({ src: 'https://example.com/media/podcast-v2.mp3', title: 'Episode 1 (edited)' });

// Remove the selected audio
editor.commands.removeAudio();
```

When a block audio ends up as the last node in the document, the command adds an empty paragraph after it.

### Layout

| Command | Description |
|---------|-------------|
| `setAudioAlign({ align })` | Sets alignment to `left`, `center`, `right`, or `none`. Resets `wrap` to `none`. |
| `setAudioWrap({ wrap })` | Sets wrapping to `left`, `right`, or `none`. A value other than `none` resets `align` to `none`. |
| `setAudioDisplay({ display })` | Converts the selected audio to `block` or `inline`. |

```ts
editor.commands.setAudioAlign({ align: 'center' });
editor.commands.setAudioWrap({ wrap: 'right' });
editor.commands.setAudioDisplay({ display: 'inline' });
```

### Playback options

`updateAudioPlaybackOptions` changes the playback flags (`controls`, `autoplay`, `loop`, `muted`), the buffering behavior, and the start time (`start`) of the selected audio. Pass `null` for a property to restore its default. The command returns `false` when a value is invalid, for example a buffering value other than `none`, `metadata`, or `auto`, or a negative `start`. The buffering property has the same name as the extension option.

```ts
editor.commands.updateAudioPlaybackOptions({ loop: true, preload: 'auto' });
```

### Captions

`toggleAudioCaption` adds a caption to the selected audio, or removes it if one exists. Pass `caption` to seed the text when you add it. If you do not, the text is `Insert caption`. When the selected audio is inline, the command converts it to a block audio first, because only block audio holds captions.

```ts
editor.commands.toggleAudioCaption({ caption: 'Episode 1' });
```

## Keyboard shortcuts

The Audio extension does not register formatting shortcuts. It does handle these keys:

| Action | Key |
|--------|-----|
| Leave a captioned audio. | <kbd>Enter</kbd> inside the caption |

Clicking an audio node selects it.

## Upload audio files

The paste and drop handler sends audio files (`audio/*` MIME types) to the shared file upload pipeline, the same one used for images and video. The upload creates the audio node and shows upload progress. The source of the node follows the effective `saveFormat` in `editor.storage.audio`: a data URL for `base64`, otherwise a blob URL.

See [File operations](../../file-handler.md) for the upload handler, progress, and cancellation. The [Image](./image.md) page describes the same pipeline for images.

### Show upload progress

Use `addNodeView` to attach your own progress UI to block audio. The factory returns a `dom` element, an optional `placement` (`'top-right'`), and an optional `onUploadState` callback that receives upload state changes.

```ts
import { HeadlessEditor, basicExtensions, audioExtension } from '@syncfusion/ej2-headless-editor';
import type { AudioUIContribution } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        basicExtensions,
        audioExtension.configure({
            addNodeView: () => ({
                audio: (): AudioUIContribution => {
                    const dom = document.createElement('div');
                    dom.className = 'upload-badge';
                    return {
                        dom,
                        placement: 'top-right',
                        onUploadState: (state) => {
                            dom.textContent = state.status;
                        }
                    };
                }
            })
        })
    ]
});
```
