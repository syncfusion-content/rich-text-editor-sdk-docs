---
layout: post
title: Events in Vue Modern Rich Text Editor | Syncfusion
description: Learn about the lifecycle, command, content, focus, dialog, file, paste and feature events of the Vue Modern Rich Text Editor and how to cancel actions.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Events in Vue Modern Rich Text Editor

This page lists the events of the Modern Rich Text Editor. Set an event as an event binding of the component, or with `addEventListener`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Cancel or track editor commands

Every editor action, whether it starts from the toolbar, a shortcut, a slash command, a dialog or code, runs as a command and raises two events:

| Event | Raised | Key arguments |
| --- | --- | --- |
| `beforeCommandExecute` | Before the command runs. Set `cancel` to `true` to stop it | `command`, `value`, `source`, `isInteracted`, `originalEvent`, `cancel` |
| `commandExecuted` | After the command runs. Not raised for canceled commands | `command`, `value`, `source`, `status`, `documentChanged`, `reason` |

`source` is one of `toolbar`, `quickToolbar`, `keyboard`, `slashCommand`, `contextMenu`, `sidebar`, `dialog`, `api` or `inputRule`. `isInteracted` is `false` only for `api`.

Stop bold only when it comes from a keyboard shortcut:

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/events-cancel-track-editor-commands/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/events-cancel-track-editor-commands/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/events-cancel-track-editor-commands" %}

Commands that are handled by the editor itself, such as `print`, `exportPdf`, `exportHtml`, `showSourceCode`, `enterFullScreen` and `insertAIContent`, also let you change `args.value` in `beforeCommandExecute`.

## Intercept Enter, Backspace and Delete

`beforeKeyAction` fires before the editor handles Enter, Backspace or Delete. Set `args.cancel` to `true` to skip the editor's handling.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/events-intercept-enter-backspace-delete/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/events-intercept-enter-backspace-delete/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/code-snippet/rich-text-editor-sdk/vue/richtexteditor-ui/events-intercept-enter-backspace-delete" %}

## Events reference

| Group | Event | Raised |
| --- | --- | --- |
| Lifecycle | `created` | After the editor is rendered |
| | `destroyed` | After the editor is destroyed |
| Focus | `focus` | When focus enters the editor or its toolbar |
| | `blur` | When focus leaves the editor |
| Commands | `beforeCommandExecute`, `commandExecuted` | Before and after every command |
| | `beforeKeyAction` | Before Enter, Backspace or Delete is handled |
| Content | `change` | After edits, once the `saveInterval` passes, or on blur |
| | `selectionChanged` | Each time the selection moves |
| Dialogs | `beforeDialogOpen`, `beforeDialogClose` | Before a dialog opens or closes |
| Files | `fileSelected`, `beforeFileUpload`, `fileUploading`, `fileUploadSuccess`, `fileUploadFailed`, `fileRemoving` | During image, video and audio uploads |
| Paste | `beforePasteCleanup`, `afterPasteCleanup` | Before and after pasted content is cleaned |
| Import and export | `wordImporting`, `documentExporting` | During Word import and Word or PDF export |
| Resize | `resizeStart`, `resizing`, `resizeStop` | While the editor, an image or a video is resized |
| Sidebar | `beforeSidebarOpen`, `beforeSidebarClose` | Before the sidebar opens or closes |
| AI Assist | `beforeAIPromptSend`, `aiResponseError` | Before a prompt is sent and when a response fails |
| Format painter | `formatPainterStateChange`, `formatPainted` | When the format painter mode changes and after formatting is applied |

Some features raise events from their settings object:

| Settings | Events |
| --- | --- |
| `toolbarSettings` | `itemClicked`, `updatedToolbarStatus` |
| `slashCommandSettings` | `itemSelect` |
| `emojiSettings` | `itemSelect` |
| `codeBlockSettings` | `languageChange` |
| `mentionSettings` | `filtering`, `mentionSelecting`, `mentionInserted`, `mentionClick` |
| `commentSettings` | `commentChange`, `beforeCommentDelete`, `commentSyncStateChange` |
| `trackChangesSettings` | `changeRecorded`, `changeResolving`, `changeResolved` |
| `versionHistorySettings` | `created`, `restoring`, `restored`, `updated`, `deleted`, `operationFailed` |

## See also

* [Methods](./methods)
* [Editor value](./editor-value)
