---
layout: post
title: File Upload Events in Vue Modern Rich Text Editor | Syncfusion
description: Learn how to handle image, video and audio upload events in the Vue Modern Rich Text Editor to cancel uploads, add headers and handle errors.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# File Upload Events in Vue Modern Rich Text Editor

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

```html
<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :imageSettings="imageSettings"
        @beforeFileUpload="onBeforeFileUpload">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension];

const imageSettings = { uploadUrl: 'https://example.com/api/images/upload' };

const onBeforeFileUpload = (args) => {
    if (!navigator.onLine) {
        args.cancel = true;
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
```

## Add authentication headers to file uploads

Use `fileUploading` to add headers to the upload request.

```html
<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :imageSettings="imageSettings"
        @fileUploading="onFileUploading">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension];

const imageSettings = { uploadUrl: 'https://example.com/api/images/upload' };

const onFileUploading = (args) => {
    args.currentRequest.setRequestHeader('Authorization', 'Bearer YOUR_ACCESS_TOKEN');
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
```

## Handle file upload success and failure

Use `fileUploadSuccess` and `fileUploadFailed` to react when an upload finishes. The following sample logs the result of each upload.

```html
<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :imageSettings="imageSettings"
        @fileUploadSuccess="onFileUploadSuccess"
        @fileUploadFailed="onFileUploadFailed">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension];

const imageSettings = { uploadUrl: 'https://example.com/api/images/upload' };

const onFileUploadSuccess = (args) => {
    console.log(`${args.source} uploaded`);
};

const onFileUploadFailed = (args) => {
    console.error(`${args.source} upload failed`);
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
```

## Keep an uploaded file when it is removed from the editor

Set `args.cancel` to `true` in `fileRemoving` to keep the file. The Blob URL is not revoked and `removeUrl` is not called.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re" %}

## See also

* [Images](./images)
* [Video](./video)
* [Audio](./audio)
* [Events](../events)
