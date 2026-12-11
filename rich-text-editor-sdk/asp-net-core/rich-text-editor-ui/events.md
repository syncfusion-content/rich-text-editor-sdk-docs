---
layout: post
title: Events in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn about the lifecycle, command, content, focus, dialog, file, paste and feature events of the ASP.NET Core Modern Rich Text Editor and how to cancel actions.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Events in ASP.NET Core Modern Rich Text Editor

This page lists the events of the Modern Rich Text Editor. Set an event as a property when you create the editor, or with `addEventListener`.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

## Cancel or track editor commands

Every editor action, whether it starts from the toolbar, a shortcut, a slash command, a dialog or code, runs as a command and raises two events:

| Event | Raised | Key arguments |
| --- | --- | --- |
| `BeforeCommandExecute` | Before the command runs. Set `cancel` to `true` to stop it | `command`, `value`, `source`, `isInteracted`, `originalEvent`, `cancel` |
| `CommandExecuted` | After the command runs. Not raised for canceled commands | `command`, `value`, `source`, `status`, `documentChanged`, `reason` |

`source` is one of `toolbar`, `quickToolbar`, `keyboard`, `slashCommand`, `contextMenu`, `sidebar`, `dialog`, `api` or `inputRule`. `isInteracted` is `false` only for `api`.

Stop bold only when it comes from a keyboard shortcut:

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/events-cancel-track-editor-commands/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/events-cancel-track-editor-commands/controller.cs %}
{% endhighlight %}
{% endtabs %}

Commands that are handled by the editor itself, such as `print`, `exportPdf`, `exportHtml`, `showSourceCode`, `enterFullScreen` and `insertAIContent`, also let you change `args.value` in `BeforeCommandExecute`.

## Intercept Enter, Backspace and Delete

`BeforeKeyAction` fires before the editor handles Enter, Backspace or Delete. Set `args.cancel` to `true` to skip the editor's handling.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/events-intercept-enter-backspace-delete/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/events-intercept-enter-backspace-delete/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Events reference

| Group | Event | Raised |
| --- | --- | --- |
| Lifecycle | `Created` | After the editor is rendered |
| | `Destroyed` | After the editor is destroyed |
| Focus | `Focus` | When focus enters the editor or its toolbar |
| | `Blur` | When focus leaves the editor |
| Commands | `BeforeCommandExecute`, `CommandExecuted` | Before and after every command |
| | `BeforeKeyAction` | Before Enter, Backspace or Delete is handled |
| Content | `Change` | After edits, once the `SaveInterval` passes, or on blur |
| | `SelectionChanged` | Each time the selection moves |
| Dialogs | `BeforeDialogOpen`, `BeforeDialogClose` | Before a dialog opens or closes |
| Files | `FileSelected`, `BeforeFileUpload`, `FileUploading`, `FileUploadSuccess`, `FileUploadFailed`, `FileRemoving` | During image, video and audio uploads |
| Paste | `BeforePasteCleanup`, `AfterPasteCleanup` | Before and after pasted content is cleaned |
| Import and export | `WordImporting`, `DocumentExporting` | During Word import and Word or PDF export |
| Resize | `ResizeStart`, `Resizing`, `ResizeStop` | While the editor, an image or a video is resized |
| Sidebar | `BeforeSidebarOpen`, `BeforeSidebarClose` | Before the sidebar opens or closes |
| AI Assist | `BeforeAIPromptSend`, `AiResponseError` | Before a prompt is sent and when a response fails |
| Format painter | `FormatPainterStateChange`, `FormatPainted` | When the format painter mode changes and after formatting is applied |

Some features raise events from their settings object:

| Settings | Events |
| --- | --- |
| `ToolbarSettings` | `ItemClicked`, `UpdatedToolbarStatus` |
| `SlashCommandSettings` | `ItemSelect` |
| `EmojiSettings` | `ItemSelect` |
| `CodeBlockSettings` | `LanguageChange` |
| `MentionSettings` | `Filtering`, `MentionSelecting`, `MentionInserted`, `MentionClick` |
| `CommentSettings` | `CommentChange`, `BeforeCommentDelete`, `CommentSyncStateChange` |
| `TrackChangesSettings` | `ChangeRecorded`, `ChangeResolving`, `ChangeResolved` |
| `VersionHistorySettings` | `Created`, `Restoring`, `Restored`, `Updated`, `Deleted`, `OperationFailed` |

## See also

* [Methods](./methods)
* [Editor value](./editor-value)
