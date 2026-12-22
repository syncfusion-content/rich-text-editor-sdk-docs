---
layout: post
title: Events in JavaScript Modern Rich Text Editor | Syncfusion
description: Learn about the lifecycle, command, content, focus, dialog, file, paste and feature events of the JavaScript Modern Rich Text Editor and how to cancel actions.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Events in JavaScript Modern Rich Text Editor

This page lists the events of the Modern Rich Text Editor. Set an event as a property when you create the editor, or with [`addEventListener`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#addeventlistener).

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Cancel or track editor commands

Every editor action, whether it starts from the toolbar, a shortcut, a slash command, a dialog or code, runs as a command and raises two events:

| Event | Raised | Key arguments |
| --- | --- | --- |
| [`beforeCommandExecute`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforecommandexecute) | Before the command runs. Set `cancel` to `true` to stop it | `command`, `value`, `source`, `isInteracted`, `originalEvent`, `cancel` |
| [`commandExecuted`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#commandexecuted) | After the command runs. Not raised for canceled commands | `command`, `value`, `source`, `status`, `documentChanged`, `reason` |

`source` is one of `toolbar`, `quickToolbar`, `keyboard`, `slashCommand`, `contextMenu`, `sidebar`, `dialog`, `api` or `inputRule`. `isInteracted` is `false` only for `api`.

Stop bold only when it comes from a keyboard shortcut:

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/events-cancel-track-editor-commands/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/events-cancel-track-editor-commands/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/events-cancel-track-editor-commands" %}

Commands that are handled by the editor itself, such as `print`, `exportPdf`, `exportHtml`, `showSourceCode`, `enterFullScreen` and `insertAIContent`, also let you change `args.value` in `beforeCommandExecute`.

## Intercept Enter, Backspace and Delete

[`beforeKeyAction`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforekeyaction) fires before the editor handles Enter, Backspace or Delete. Set `args.cancel` to `true` to skip the editor's handling.

{% tabs %}
{% highlight js tabtitle="index.js" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/events-intercept-enter-backspace-delete/index.js %}
{% endhighlight %}
{% highlight html tabtitle="index.html" %}
{% include code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/events-intercept-enter-backspace-delete/index.html %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/javascript/richtexteditor-ui/events-intercept-enter-backspace-delete" %}

## Events reference

| Group | Event | Raised |
| --- | --- | --- |
| Lifecycle | [`created`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#created) | After the editor is rendered |
| | [`destroyed`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#destroyed) | After the editor is destroyed |
| Focus | [`focus`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#focus) | When focus enters the editor or its toolbar |
| | [`blur`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#blur) | When focus leaves the editor |
| Commands | `beforeCommandExecute`, `commandExecuted` | Before and after every command |
| | [`beforeKeyAction`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforekeyaction) | Before Enter, Backspace or Delete is handled |
| Content | [`change`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#change) | After edits, once the [`saveInterval`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#saveinterval) passes, or on blur |
| | [`selectionChanged`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#selectionchanged) | Each time the selection moves |
| Dialogs | [`beforeDialogOpen`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforedialogopen), [`beforeDialogClose`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforedialogclose) | Before a dialog opens or closes |
| Files | [`fileSelected`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileselected), [`beforeFileUpload`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforefileupload), [`fileUploading`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileuploading), [`fileUploadSuccess`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileuploadsuccess), [`fileUploadFailed`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileuploadfailed), [`fileRemoving`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#fileremoving) | During image, video and audio uploads |
| Paste | [`beforePasteCleanup`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforepastecleanup), [`afterPasteCleanup`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#afterpastecleanup) | Before and after pasted content is cleaned |
| Import and export | [`wordImporting`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#wordimporting), [`documentExporting`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#documentexporting) | During Word import and Word or PDF export |
| Resize | [`resizeStart`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#resizestart), [`resizing`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#resizing), [`resizeStop`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#resizestop) | While the editor, an image or a video is resized |
| Sidebar | [`beforeSidebarOpen`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforesidebaropen), [`beforeSidebarClose`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforesidebarclose) | Before the sidebar opens or closes |
| AI Assist | [`beforeAIPromptSend`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#beforeaipromptsend), [`aiResponseError`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#airesponseerror) | Before a prompt is sent and when a response fails |
| Format painter | [`formatPainterStateChange`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#formatpainterstatechange), [`formatPainted`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#formatpainted) | When the format painter mode changes and after formatting is applied |

Some features raise events from their settings object:

| Settings | Events |
| --- | --- |
| [`toolbarSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/toolbarsettings) | [`itemClicked`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/toolbarsettings#itemclicked), [`updatedToolbarStatus`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/toolbarsettings#updatedtoolbarstatus) |
| [`slashCommandSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/slashcommandsettings) | [`itemSelect`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/slashcommandsettings#itemselect) |
| [`emojiSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#emojisettings) | `itemSelect` |
| [`codeBlockSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/codeblocksettings) | [`languageChange`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/codeblocksettings#languagechange) |
| [`mentionSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#mentionsettings) | `filtering`, `mentionSelecting`, `mentionInserted`, `mentionClick` |
| [`commentSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#commentsettings) | `commentChange`, `beforeCommentDelete`, `commentSyncStateChange` |
| [`trackChangesSettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#trackchangessettings) | `changeRecorded`, `changeResolving`, `changeResolved` |
| [`versionHistorySettings`](https://ej2.syncfusion.com/documentation/api/richtexteditor-ui/index-default#versionhistorysettings) | `created`, `restoring`, `restored`, `updated`, `deleted`, `operationFailed` |

## See also

* [Methods](./methods)
* [Editor value](./editor-value)
