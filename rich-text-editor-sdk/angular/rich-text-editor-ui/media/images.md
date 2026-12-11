---
layout: post
title: Images in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to insert, upload, resize, align and caption images and use the image quick toolbar in the Angular Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Images in Angular Modern Rich Text Editor

Load `imageExtension`, which is also part of `standardExtension`, and add the `Image` toolbar item to let users insert images.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert an image

Clicking **Image**, or pressing Ctrl + Shift + I (Cmd + Shift + I on macOS), opens the Insert Image dialog. The user can browse for a file, drop a file on the dialog, or type a web address.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/images-insert-image/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/images-insert-image/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/images-insert-image" %}

Users can also drag image files into the editor, paste images from the clipboard, or choose **Image** in the slash command popup.

To insert an image from code:

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
editor.commands().image().insertImage({ src: 'https://example.com/photo.jpg', alt: 'Team photo', width: 400 }).apply();
```

## Configure image settings

Use `imageSettings` to control which images users can insert, how they are stored and how they are displayed.

| Property | Default | Description |
| --- | --- | --- |
| `allowedTypes` | `['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp']` | File types users can insert |
| `maxFileSize` | `30000000` (30 MB) | Largest file size, in bytes |
| `saveFormat` | `'Blob'` | How local images are stored when no upload URL is set: `'Blob'` (object URL) or `'Base64'` (data URI) |
| `display` | `'inline'` | Shows new images `'inline'` with the text or as a block (`'break'`) |
| `dimension` | `width: 'auto'`, `height: 'auto'` | Default `width`, `height` and their `min` and `max` limits |
| `resize` | `true` | Lets users resize images with the handles |
| `uploadUrl`, `removeUrl`, `imageUrl` | `null` | Server endpoints. See below |

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/images-configure-image-settings/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/images-configure-image-settings/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/images-configure-image-settings" %}

N> When you change `dimension` at runtime, assign the whole object.

## Upload images to a server

Set `uploadUrl` to the endpoint that receives image files by POST request. Set `imageUrl` to the base address the editor uses to build the image source from the file name the server returns. Set `removeUrl` to the endpoint that deletes an uploaded image when the user removes or replaces it.

```typescript
import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, imageExtension, RichTextEditorUIModel, ImageSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [imageSettings]='imageSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, imageExtension];

    public imageSettings: ImageSettingsModel = {
        uploadUrl: 'https://example.com/api/images/upload',
        removeUrl: 'https://example.com/api/images/remove',
        imageUrl: 'https://example.com/uploads/'
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Image'] };
}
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

Users can also drag the resize handles of a selected image when `resize` is `true`. To change the quick toolbar items, set `quickToolbarSettings.image`.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
editor.commands().image().altText('Team photo').apply();
editor.commands().image().align('center').apply();
editor.commands().image().dimension(320, 240).apply();
```

## See also

* [File upload events](./file-upload-events)
* [Video](./video)
* [Paste cleanup](../paste-cleanup)
* [Quick toolbar](../quick-toolbar)
