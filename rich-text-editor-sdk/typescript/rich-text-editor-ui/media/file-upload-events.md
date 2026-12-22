---
layout: post
title: File Upload Events in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to handle image, video and audio upload events in the TypeScript Modern Rich Text Editor to cancel uploads, add headers and handle errors.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# File Upload Events in TypeScript Modern Rich Text Editor

When users insert images, videos or audio, the editor raises events you can use to control the upload. Each event's `source` argument names the feature: `Image`, `Video` or `Audio`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Event | Raised | Cancelable |
| --- | --- | --- |
| [`fileSelected`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileselected) | When the user selects files | No |
| [`beforeFileUpload`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforefileupload) | Before a file is sent to `uploadUrl` | Yes |
| [`fileUploading`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileuploading) | While the file uploads. Use it to add request headers or form data | Yes |
| [`fileUploadSuccess`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileuploadsuccess) | After the server accepts the file | No |
| [`fileUploadFailed`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileuploadfailed) | When the upload fails | No |
| [`fileRemoving`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileremoving) | Before an uploaded file is removed, either by revoking a Blob URL or by calling `removeUrl` | Yes |

## Cancel a file upload before it starts

The `beforeFileUpload` event is raised before a file is sent to `uploadUrl`. Set `args.cancel` to `true` to stop the upload. The following sample cancels uploads while the browser is offline.

```typescript
import { RichTextEditorUI, standardExtension, BeforeFileUploadEventArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    imageSettings: { uploadUrl: 'https://example.com/api/images/upload' },
    beforeFileUpload: (args: BeforeFileUploadEventArgs) => {
        if (!navigator.onLine) {
            args.cancel = true;
        }
    }
});
editor.appendTo('#editor');
```

## Add authentication headers to file uploads

Use `fileUploading` to add headers to the upload request.

```typescript
import { RichTextEditorUI, standardExtension, FileUploadingEventArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    imageSettings: { uploadUrl: 'https://example.com/api/images/upload' },
    fileUploading: (args: FileUploadingEventArgs) => {
        args.currentRequest.setRequestHeader('Authorization', 'Bearer YOUR_ACCESS_TOKEN');
    }
});
editor.appendTo('#editor');
```

## Handle file upload success and failure

Use `fileUploadSuccess` and `fileUploadFailed` to react when an upload finishes. The following sample logs the result of each upload.

```typescript
import {
    RichTextEditorUI, standardExtension, FileUploadFailedEventArgs, FileUploadSuccessEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    imageSettings: { uploadUrl: 'https://example.com/api/images/upload' },
    fileUploadSuccess: (args: FileUploadSuccessEventArgs) => {
        console.log(`${args.source} uploaded`);
    },
    fileUploadFailed: (args: FileUploadFailedEventArgs) => {
        console.error(`${args.source} upload failed`);
    }
});
editor.appendTo('#editor');
```

## Keep an uploaded file when it is removed from the editor

Set `args.cancel` to `true` in `fileRemoving` to keep the file. The Blob URL is not revoked and `removeUrl` is not called.

{% tabs %}
{% highlight ts tabtitle="index.ts" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re/index.ts %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/typescript/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re" %}

## See also

* [Images](./images)
* [Video](./video)
* [Audio](./audio)
* [Events](../events)
