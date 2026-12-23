---
layout: post
title: Comments in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to add, reply to, resolve and store comment threads, control permissions and handle comment events in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Comments in ASP.NET Core Modern Rich Text Editor

Comments let users discuss parts of the content. A comment is attached to the selected text and can have replies; the thread can be resolved and reopened. Comments are not part of a preset: load `EditorExtension.Comments` and set the current user.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Enable comments

Load `EditorExtension.Comments`, set the current user in `CommentSettings.User`, and add the `AddComment` and `ViewComments` toolbar items. Select text and click **Add Comment** to start a thread.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/comments-enable-comments/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/comments-enable-comments/controller.cs %}
{% endhighlight %}
{% endtabs %}

| Toolbar item | Action |
| --- | --- |
| `AddComment` | Opens the comment box for the selected text. Shortcut: Ctrl + Alt + M (Cmd + Option + M on macOS) |
| `ViewComments` | Opens the Comments panel in the sidebar |

## Add, reply to, edit and delete comments

Select text and click **Add Comment** to start a thread. Commented text is highlighted; click it to open the thread. In a thread, users can reply, edit or delete their messages, and delete the whole thread.

## Resolve and reopen comment threads

Resolve a thread when the discussion is finished; it moves out of the open list. Reopen it to continue. The Comments panel filters threads by status (open or resolved).

## Configure comment settings

| Property | Default | Description |
| --- | --- | --- |
| `User` | `null` | The current user: `id`, `name`, and optional `avatarUrl` and `color`. Required to add or change comments |
| `DocumentId` | `'default'` | Identifies the document when comments are stored |
| `Provider` | `null` | Where comments are stored. See below |
| `OrphanPolicy` | `'resolve'` | What happens to a thread when its text is deleted: `'resolve'`, `'keep'` or `'delete'` |
| `CanPerform` | `null` | Permission callback. See below |

## Store comments with a comment provider

By default, comments live in the editor while the page is open. Set `Provider` to keep them: the package exports `IndexedDbCommentProvider`, which stores comments in the browser, and the `CommentProvider` interface for your own storage, such as your server. With [real-time collaboration](./real-time-collaboration), you can also share comments through Yjs. See [Using comments with collaboration](#using-comments-with-collaboration).

### Implement a custom comment provider

To store comments on your server, implement the `CommentProvider` interface. Every method returns a promise.

| Member | Required | Description |
| --- | --- | --- |
| `id` | Yes | A stable name for the provider |
| `loadThreads(documentId)` | Yes | Returns every thread of the document |
| `createThread(thread)` | Yes | Saves a new thread and returns the saved thread |
| `updateThread(thread, baseVersion?)` | Yes | Replaces a saved thread and returns it. `baseVersion` is the version the editor last saw, so you can detect conflicts |
| `deleteThread(threadId)` | Yes | Marks a thread as deleted |
| `purgeThread(threadId)` | Yes | Removes a thread permanently |
| `subscribe(listener)` | Yes | Lets the provider report changes made elsewhere. Returns a function that stops the subscription |
| `connect(context)`, `disconnect()` | No | Open and close the connection. `context` has the `documentId` and the `user` |
| `createComment`, `updateComment`, `deleteComment` | No | Save a single reply. Without them, the editor saves replies by calling `updateThread` with the whole thread |

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Standard, EditorExtension.Comments })"
    created="onCreated">
    <e-richtexteditorui-commentsettings user="@(new { id = "u1", name = "Alex Morgan" })" documentId="article-42"></e-richtexteditorui-commentsettings>
</ejs-richtexteditorui>

<script>
    var baseUrl = 'https://example.com/api/comments';

    function send(url, method, body) {
        return fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: body ? JSON.stringify(body) : undefined
        }).then(function (response) {
            if (!response.ok) {
                throw new Error('Comment request failed: ' + response.status);
            }
            return response.status === 204 ? undefined : response.json();
        });
    }

    var serverProvider = {
        id: 'server',
        loadThreads: function (documentId) {
            return send(baseUrl + '?documentId=' + encodeURIComponent(documentId), 'GET');
        },
        createThread: function (thread) { return send(baseUrl, 'POST', thread); },
        updateThread: function (thread) { return send(baseUrl + '/' + thread.id, 'PUT', thread); },
        deleteThread: function (threadId) { return send(baseUrl + '/' + threadId, 'DELETE'); },
        purgeThread: function (threadId) { return send(baseUrl + '/' + threadId + '?purge=true', 'DELETE'); },
        subscribe: function () { return function () { }; }
    };

    function onCreated() {
        var editor = document.getElementById('editor').ej2_instances[0];
        editor.commentSettings.provider = serverProvider;
        editor.dataBind();
    }
</script>
```

When a provider call fails, the editor keeps the user's changes and raises `CommentSyncStateChange` with `status: 'error'`. `reason` is `'loadFailed'` when threads can't be loaded and `'providerError'` when a change can't be saved. After the next successful save, it reports `status: 'ready'` with `reason: 'providerRecovered'`.

## Control comment permissions

`CanPerform` receives the action (`'create'`, `'edit'`, `'delete'`, `'resolve'` or `'reopen'`) and the author of the item. Return `false` to block the action.

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/comments-control-comment-permissions/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/comments-control-comment-permissions/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Manage comments programmatically

Use `editor.ui.comment` when `EditorExtension.Comments` is loaded. Message content is an object with a `format` (`'text'` or `'html'`) and a `value`.

| Method | Description |
| --- | --- |
| `getThreads(status?)` | Returns the threads, optionally filtered by status |
| `addThread(content)` | Adds a thread on the current selection |
| `reply(threadId, content)` | Adds a reply |
| `editMessage(threadId, messageId, content)` | Changes a message |
| `deleteMessage(threadId, messageId)` | Deletes a message |
| `resolve(threadId)`, `reopen(threadId)` | Resolves or reopens a thread |
| `selectThread(threadId, setSelection?)`, `unselectThread()` | Selects a thread, optionally moving the editor selection to its text |

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.ui.comment.addThread({ format: 'text', value: 'Please check this figure.' });
```

## Handle comment events

These events are set inside [CommentSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICommentSettingsBuilder.html).

| Event | Raised | Arguments |
| --- | --- | --- |
| `CommentChange` | After a thread or message is added, changed, resolved or deleted | `action`, `threadId`, `messageId`, `threads` |
| `BeforeCommentDelete` | Before an orphaned thread is deleted by the orphan policy | `threadId`, `thread`, `deleteReason`, `cancel` |
| `CommentSyncStateChange` | When the sync state with the provider changes | `status`, `previousState`, `currentState`, `reason` |

{% tabs %}
{% highlight cshtml tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/comments-handle-comment-events/tagHelper %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-core/richtexteditor-ui/comments-handle-comment-events/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Using comments with collaboration

With [real-time collaboration](./real-time-collaboration), set `Comments` to `true` in [CollaborationSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICollaborationSettingsBuilder.html) to share comments with every collaborator. Each user still needs `EditorExtension.Comments` and their own `CommentSettings.User`.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Standard, EditorExtension.Collaboration, EditorExtension.Comments })"
    created="onCreated">
    <e-richtexteditorui-collaborationsettings cursor="@(new { user = new { id = "u1", name = "Alex Morgan", color = "#2563EB" } })" comments="true"></e-richtexteditorui-collaborationsettings>
    <e-richtexteditorui-commentsettings user="@(new { id = "u1", name = "Alex Morgan", color = "#2563EB" })"></e-richtexteditorui-commentsettings>
    <e-richtexteditorui-toolbarsettings items="@(new string[] { "Bold", "Italic", "|", "AddComment", "ViewComments" })"></e-richtexteditorui-toolbarsettings>
</ejs-richtexteditorui>

<script>
    var doc = new Y.Doc();

    var provider = new WebsocketProvider('wss://example.com/collab', 'article-42', doc);

    function onCreated() {
        var editor = document.getElementById('editor').ej2_instances[0];
        editor.collaborationSettings.yjs = Y;
        editor.collaborationSettings.fragment = doc.getXmlFragment('prosemirror');
        editor.collaborationSettings.awareness = provider.awareness;
        editor.collaborationSettings.synced = new Promise(function (resolve) { return provider.once('sync', function () { return resolve(); }); });
        editor.dataBind();
    }
</script>
```

Don't set `CommentSettings.Provider` in this setup. If it is set, it takes precedence and comments are not shared through Yjs.

### What synchronizes through Yjs

| Part of a comment | Where it is kept | How it reaches other users |
| --- | --- | --- |
| Anchor (the highlighted text) | In the document content, as part of the text it marks | With the document edits |
| Threads, messages and status (open or resolved) | In the shared Yjs document, next to the content | Through the same Yjs provider, as soon as they change |

Every collaborator sees new threads, replies, edits, deletions and status changes at once. A user who joins later receives all of them with the document.

### Synchronization is not persistence

Yjs synchronizes comments between the users who are connected. It does not store them. In collaborative mode the shared Yjs document is the only place comments are kept: the editor doesn't save them to a comment provider.

Comments therefore last exactly as long as your shared Yjs document does. If they must survive a server restart, or the end of a session when every user has left, configure your Yjs provider or server to persist the document (for example, a `y-websocket` server with persistence enabled, or a backend that stores Yjs updates in a database). Persisting the document also persists the document content and the comments together.

N> Without persistence on the Yjs side, comments are lost when the last user disconnects and the server discards the document.

### Behavior in collaborative mode

* Comments can't be added or changed until `Synced` resolves, when `Synced` is set. Set `Synced` so users can't comment on a document that hasn't loaded yet.
* The orphan policy (`OrphanPolicy`) is applied only by the user who deleted the commented text. Other users receive the result and don't apply it again.
* Undo and redo affect only the local user's own edits. Undo also reverses the user's own thread creation or deletion. Replies, message edits and status changes are not undone.
* `CanPerform` runs on each user's own editor. It controls what that user can do from their editor; it is not a server-side check.
* If the shared comment data was written by a newer, incompatible version of the editor, comments are not loaded, `CommentSyncStateChange` reports the error, and comment commands are refused.
* The browser must support `crypto.getRandomValues`, which is used to create comment IDs that don't collide between users.

## See also

* [Track changes](./track-changes)
* [Real-time collaboration](./real-time-collaboration)
* [Sidebar](../sidebar)
