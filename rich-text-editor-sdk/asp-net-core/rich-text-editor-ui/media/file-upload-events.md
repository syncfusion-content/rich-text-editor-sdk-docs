---
layout: post
title: File Upload Events in Modern Rich Text Editor | Syncfusion
description: Learn how to handle image, video and audio upload events in the ASP.NET Core Modern Rich Text Editor to cancel uploads, add headers and handle errors.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# File Upload Events in ASP.NET Core Modern Rich Text Editor

When users insert images, videos or audio, the editor raises events you can use to control the upload. Each event's `source` argument names the feature: `Image`, `Video` or `Audio`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Event | Raised | Cancelable |
| --- | --- | --- |
| [FileSelected](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileSelected) | When the user selects files | No |
| [BeforeFileUpload](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeFileUpload) | Before a file is sent to `UploadUrl` | Yes |
| [FileUploading](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileUploading) | While the file uploads. Use it to add request headers or form data | Yes |
| [FileUploadSuccess](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileUploadSuccess) | After the server accepts the file | No |
| [FileUploadFailed](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileUploadFailed) | When the upload fails | No |
| [FileRemoving](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileRemoving) | Before an uploaded file is removed, either by revoking a Blob URL or by calling `RemoveUrl` | Yes |

## Cancel a file upload before it starts

The `BeforeFileUpload` event is raised before a file is sent to `UploadUrl`. Set `args.cancel` to `true` to stop the upload. The following sample cancels uploads while the browser is offline.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Standard })"
    beforeFileUpload="onBeforeFileUpload">
    <e-richtexteditorui-imagesettings uploadUrl="https://example.com/api/images/upload"></e-richtexteditorui-imagesettings>
</ejs-richtexteditorui>

<script>
    function onBeforeFileUpload(args) {
        if (!navigator.onLine) {
            args.cancel = true;
        }
    }
</script>
```

## Add authentication headers to file uploads

Use `FileUploading` to add headers to the upload request.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Standard })"
    fileUploading="onFileUploading">
    <e-richtexteditorui-imagesettings uploadUrl="https://example.com/api/images/upload"></e-richtexteditorui-imagesettings>
</ejs-richtexteditorui>

<script>
    function onFileUploading(args) {
        args.currentRequest.setRequestHeader('Authorization', 'Bearer YOUR_ACCESS_TOKEN');
    }
</script>
```

## Handle file upload success and failure

Use `FileUploadSuccess` and `FileUploadFailed` to react when an upload finishes. The following sample logs the result of each upload.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Standard })"
    fileUploadSuccess="onFileUploadSuccess"
    fileUploadFailed="onFileUploadFailed">
    <e-richtexteditorui-imagesettings uploadUrl="https://example.com/api/images/upload"></e-richtexteditorui-imagesettings>
</ejs-richtexteditorui>

<script>
    function onFileUploadSuccess(args) {
        console.log("".concat(args.source, " uploaded"));
    }

    function onFileUploadFailed(args) {
        console.error("".concat(args.source, " upload failed"));
    }
</script>
```

## Keep an uploaded file when it is removed from the editor

Set `args.cancel` to `true` in `FileRemoving` to keep the file. The Blob URL is not revoked and `RemoveUrl` is not called.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/file-upload-events-keep-uploaded-file-when-it-re/controller.cs %}
{% endhighlight %}
{% endtabs %}

## See also

* [Images](./images)
* [Video](./video)
* [Audio](./audio)
* [Events](../events)
