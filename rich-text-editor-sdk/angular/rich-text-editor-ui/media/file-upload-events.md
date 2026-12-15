---
layout: post
title: File Upload Events in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to handle image, video and audio upload events in the Angular Modern Rich Text Editor to cancel uploads, add headers and handle errors.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# File Upload Events in Angular Modern Rich Text Editor

When users insert images, videos or audio, the editor raises events you can use to control the upload. Each event's `source` argument names the feature: `Image`, `Video` or `Audio`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Event | Raised | Cancelable |
| --- | --- | --- |
| `fileSelected` | When the user selects files | No |
| `beforeFileUpload` | Before a file is sent to `uploadUrl` | Yes |
| `fileUploading` | While the file uploads. Use it to add request headers or form data | Yes |
| `fileUploadSuccess` | After the server accepts the file | No |
| `fileUploadFailed` | When the upload fails | No |
| `fileRemoving` | Before an uploaded file is removed, either by revoking a Blob URL or by calling `removeUrl` | Yes |

## Cancel a file upload before it starts

The `beforeFileUpload` event is raised before a file is sent to `uploadUrl`. Set `args.cancel` to `true` to stop the upload. The following sample cancels uploads while the browser is offline.

```typescript
import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, BeforeFileUploadEventArgs, RichTextEditorUIModel,
    ImageSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [imageSettings]='imageSettings'
            (beforeFileUpload)='onBeforeFileUpload($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public imageSettings: ImageSettingsModel = { uploadUrl: 'https://example.com/api/images/upload' };

    public onBeforeFileUpload = (args: BeforeFileUploadEventArgs) => {
        if (!navigator.onLine) {
            args.cancel = true;
        }
    };
}
```

## Add authentication headers to file uploads

Use `fileUploading` to add headers to the upload request.

```typescript
import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, FileUploadingEventArgs, RichTextEditorUIModel,
    ImageSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [imageSettings]='imageSettings'
            (fileUploading)='onFileUploading($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public imageSettings: ImageSettingsModel = { uploadUrl: 'https://example.com/api/images/upload' };

    public onFileUploading = (args: FileUploadingEventArgs) => {
        args.currentRequest.setRequestHeader('Authorization', 'Bearer YOUR_ACCESS_TOKEN');
    };
}
```

## Handle file upload success and failure

Use `fileUploadSuccess` and `fileUploadFailed` to react when an upload finishes. The following sample logs the result of each upload.

```typescript
import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, FileUploadFailedEventArgs, FileUploadSuccessEventArgs,
    RichTextEditorUIModel, ImageSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [imageSettings]='imageSettings'
            (fileUploadSuccess)='onFileUploadSuccess($event)'
            (fileUploadFailed)='onFileUploadFailed($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public imageSettings: ImageSettingsModel = { uploadUrl: 'https://example.com/api/images/upload' };

    public onFileUploadSuccess = (args: FileUploadSuccessEventArgs) => {
        console.log(`${args.source} uploaded`);
    };

    public onFileUploadFailed = (args: FileUploadFailedEventArgs) => {
        console.error(`${args.source} upload failed`);
    };
}
```

## Keep an uploaded file when it is removed from the editor

Set `args.cancel` to `true` in `fileRemoving` to keep the file. The Blob URL is not revoked and `removeUrl` is not called.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re" %}

## See also

* [Images](./images)
* [Video](./video)
* [Audio](./audio)
* [Events](../events)
