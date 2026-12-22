---
layout: post
title: File Upload Events in React Modern Rich Text Editor | Syncfusion
description: Learn how to handle image, video and audio upload events in the React Modern Rich Text Editor to cancel uploads, add headers and handle errors.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# File Upload Events in React Modern Rich Text Editor

When users insert images, videos or audio, the editor raises events you can use to control the upload. Each event's `source` argument names the feature: `Image`, `Video` or `Audio`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Event | Raised | Cancelable |
| --- | --- | --- |
| [`fileSelected`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#fileselected) | When the user selects files | No |
| [`beforeFileUpload`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#beforefileupload) | Before a file is sent to `uploadUrl` | Yes |
| [`fileUploading`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#fileuploading) | While the file uploads. Use it to add request headers or form data | Yes |
| [`fileUploadSuccess`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#fileuploadsuccess) | After the server accepts the file | No |
| [`fileUploadFailed`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#fileuploadfailed) | When the upload fails | No |
| [`fileRemoving`](https://ej2.syncfusion.com/react/documentation/api/richtexteditor-ui/index-default#fileremoving) | Before an uploaded file is removed, either by revoking a Blob URL or by calling `removeUrl` | Yes |

## Cancel a file upload before it starts

The `beforeFileUpload` event is raised before a file is sent to `uploadUrl`. Set `args.cancel` to `true` to stop the upload. The following sample cancels uploads while the browser is offline.

```ts
import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, BeforeFileUploadEventArgs, ImageSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const imageSettings: ImageSettingsModel = { uploadUrl: 'https://example.com/api/images/upload' };

const beforeFileUpload = (args: BeforeFileUploadEventArgs) => {
    if (!navigator.onLine) {
        args.cancel = true;
    }
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            imageSettings={imageSettings}
            beforeFileUpload={beforeFileUpload}
        />
    );
}

export default App;
```

## Add authentication headers to file uploads

Use `fileUploading` to add headers to the upload request.

```ts
import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, FileUploadingEventArgs, ImageSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const imageSettings: ImageSettingsModel = { uploadUrl: 'https://example.com/api/images/upload' };

const fileUploading = (args: FileUploadingEventArgs) => {
    args.currentRequest.setRequestHeader('Authorization', 'Bearer YOUR_ACCESS_TOKEN');
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            imageSettings={imageSettings}
            fileUploading={fileUploading}
        />
    );
}

export default App;
```

## Handle file upload success and failure

Use `fileUploadSuccess` and `fileUploadFailed` to react when an upload finishes. The following sample logs the result of each upload.

```ts
import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, FileUploadFailedEventArgs, FileUploadSuccessEventArgs,
    ImageSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const imageSettings: ImageSettingsModel = { uploadUrl: 'https://example.com/api/images/upload' };

const fileUploadSuccess = (args: FileUploadSuccessEventArgs) => {
    console.log(`${args.source} uploaded`);
};

const fileUploadFailed = (args: FileUploadFailedEventArgs) => {
    console.error(`${args.source} upload failed`);
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            imageSettings={imageSettings}
            fileUploadSuccess={fileUploadSuccess}
            fileUploadFailed={fileUploadFailed}
        />
    );
}

export default App;
```

## Keep an uploaded file when it is removed from the editor

Set `args.cancel` to `true` in `fileRemoving` to keep the file. The Blob URL is not revoked and `removeUrl` is not called.

{% tabs %}
{% highlight ts tabtitle="App.tsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re/app/App.tsx %}
{% endhighlight %}
{% highlight js tabtitle="App.jsx" %}
{% include code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re/app/App.jsx %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/react/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re" %}

## See also

* [Images](./images)
* [Video](./video)
* [Audio](./audio)
* [Events](../events)
