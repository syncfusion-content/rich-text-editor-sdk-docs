---
layout: post
title: Images in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to insert, upload, resize, align and caption images and use the image quick toolbar in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Images in TypeScript Modern Rich Text Editor

Load `imageExtension`, which is also part of `standardExtension`, and add the `Image` toolbar item to let users insert images.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert an image

Clicking **Image**, or pressing Ctrl + Shift + I (Cmd + Shift + I on macOS), opens the Insert Image dialog. The user can browse for a file, drop a file on the dialog, or type a web address.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/images-insert-image/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/images-insert-image/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/images-insert-image" %}

Users can also drag image files into the editor, paste images from the clipboard, or choose **Image** in the slash command popup.

To insert an image from code:

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().image().insertImage({ src: 'https://example.com/photo.jpg', alt: 'Team photo', width: 400 }).apply();
```

## Configure image settings

Use [`imageSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings) to control which images users can insert, how they are stored and how they are displayed.

| Property | Default | Description |
| --- | --- | --- |
| [`allowedTypes`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings#allowedtypes) | `['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.webp']` | File types users can insert |
| [`maxFileSize`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings#maxfilesize) | `30000000` (30 MB) | Largest file size, in bytes |
| [`saveFormat`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings#saveformat) | `'Blob'` | How local images are stored when no upload URL is set: `'Blob'` (object URL) or `'Base64'` (data URI) |
| `display` | `'inline'` | Shows new images `'inline'` with the text or as a block (`'break'`) |
| `dimension` | `width: 'auto'`, `height: 'auto'` | Default `width`, `height` and their `min` and `max` limits |
| `resize` | `true` | Lets users resize images with the handles |
| [`uploadUrl`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings#uploadurl), [`removeUrl`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings#removeurl), [`imageUrl`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/imagesettings#imageurl) | `null` | Server endpoints. See below |

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/images-configure-image-settings/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/images-configure-image-settings/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/images-configure-image-settings" %}

N> When you change `dimension` at runtime, assign the whole object.

## Upload images to a server

Set `uploadUrl` to the endpoint that receives image files by POST request. Set `imageUrl` to the base address the editor uses to build the image source from the file name the server returns. Set `removeUrl` to the endpoint that deletes an uploaded image when the user removes or replaces it.

```typescript
import { RichTextEditorUI, basicExtension, imageExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, imageExtension],
    imageSettings: {
        uploadUrl: 'https://example.com/api/images/upload',
        removeUrl: 'https://example.com/api/images/remove',
        imageUrl: 'https://example.com/uploads/'
    },
    toolbarSettings: { items: ['Image'] }
});
editor.appendTo('#editor');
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
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().image().altText('Team photo').apply();
editor.commands().image().align('center').apply();
editor.commands().image().dimension(320, 240).apply();
```

## See also

* [File upload events](./file-upload-events)
* [Video](./video)
* [Paste cleanup](../paste-cleanup)
* [Quick toolbar](../quick-toolbar)
