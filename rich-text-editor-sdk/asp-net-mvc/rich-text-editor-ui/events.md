---
layout: post
title: Events in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn about the lifecycle, command, content, focus, dialog, file, paste and feature events of the ASP.NET MVC Modern Rich Text Editor and how to cancel actions.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Events in ASP.NET MVC Modern Rich Text Editor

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
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/events-cancel-track-editor-commands/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/events-cancel-track-editor-commands/controller.cs %}
{% endhighlight %}
{% endtabs %}

Commands that are handled by the editor itself, such as `print`, `exportPdf`, `exportHtml`, `showSourceCode`, `enterFullScreen` and `insertAIContent`, also let you change `args.value` in `BeforeCommandExecute`.

## Intercept Enter, Backspace and Delete

`BeforeKeyAction` fires before the editor handles Enter, Backspace or Delete. Set `args.cancel` to `true` to skip the editor's handling.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/events-intercept-enter-backspace-delete/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/events-intercept-enter-backspace-delete/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Events reference

| Group | Event | Raised |
| --- | --- | --- |
| Lifecycle | [`Created`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Created) | After the editor is rendered |
| | [`Destroyed`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Destroyed) | After the editor is destroyed |
| Focus | [`Focus`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Focus) | When focus enters the editor or its toolbar |
| | [`Blur`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Blur) | When focus leaves the editor |
| Commands | `BeforeCommandExecute`, `CommandExecuted` | Before and after every command |
| | `BeforeKeyAction` | Before Enter, Backspace or Delete is handled |
| Content | [`Change`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Change) | After edits, once the [`SaveInterval`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_SaveInterval) passes, or on blur |
| | [`SelectionChanged`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_SelectionChanged) | Each time the selection moves |
| Dialogs | [`BeforeDialogOpen`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeDialogOpen), [`BeforeDialogClose`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeDialogClose) | Before a dialog opens or closes |
| Files | [`FileSelected`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileSelected), [`BeforeFileUpload`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeFileUpload), [`FileUploading`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileUploading), [`FileUploadSuccess`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileUploadSuccess), [`FileUploadFailed`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileUploadFailed), [`FileRemoving`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FileRemoving) | During image, video and audio uploads |
| Paste | [`BeforePasteCleanup`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforePasteCleanup), [`AfterPasteCleanup`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_AfterPasteCleanup) | Before and after pasted content is cleaned |
| Import and export | [`WordImporting`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_WordImporting), [`DocumentExporting`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_DocumentExporting) | During Word import and Word or PDF export |
| Resize | [`ResizeStart`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_ResizeStart), [`Resizing`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_Resizing), [`ResizeStop`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_ResizeStop) | While the editor, an image or a video is resized |
| Sidebar | [`BeforeSidebarOpen`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeSidebarOpen), [`BeforeSidebarClose`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeSidebarClose) | Before the sidebar opens or closes |
| AI Assist | [`BeforeAIPromptSend`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_BeforeAIPromptSend), [`AiResponseError`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_AiResponseError) | Before a prompt is sent and when a response fails |
| Format painter | [`FormatPainterStateChange`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FormatPainterStateChange), [`FormatPainted`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUI.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUI_FormatPainted) | When the format painter mode changes and after formatting is applied |

Some features raise events from their settings object:

| Settings | Events |
| --- | --- |
| [`ToolbarSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIToolbarSettings.html) | [`ItemClicked`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIToolbarSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIToolbarSettings_ItemClicked), [`UpdatedToolbarStatus`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIToolbarSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIToolbarSettings_UpdatedToolbarStatus) |
| [`SlashCommandSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUISlashCommandSettings.html) | [`ItemSelect`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUISlashCommandSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUISlashCommandSettings_ItemSelect) |
| [`EmojiSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIEmojiSettings.html) | [`ItemSelect`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIEmojiSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIEmojiSettings_ItemSelect) |
| [`CodeBlockSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICodeBlockSettings.html) | [`LanguageChange`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICodeBlockSettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUICodeBlockSettings_LanguageChange) |
| [`MentionSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIMentionSettings.html) | `Filtering`, `MentionSelecting`, `MentionInserted`, `MentionClick` |
| [`CommentSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICommentSettings.html) | `CommentChange`, `BeforeCommentDelete`, `CommentSyncStateChange` |
| [`TrackChangesSettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUITrackChangesSettings.html) | `ChangeRecorded`, `ChangeResolving`, `ChangeResolved` |
| [`VersionHistorySettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVersionHistorySettings.html) | `Created`, `Restoring`, `Restored`, `Updated`, `Deleted`, `OperationFailed` |

## See also

* [Methods](./methods)
* [Editor value](./editor-value)
