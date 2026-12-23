---
layout: post
title: Version History in ASP.NET MVC Modern Rich Text Editor | Syncfusion
description: Learn how to save, view, compare and restore document versions with storage, automatic snapshots and retention in the ASP.NET MVC Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Version History in ASP.NET MVC Modern Rich Text Editor

Version history saves snapshots of the document, called versions, so users can review earlier versions and restore one. The toolbar calls a version saved by name a revision. Load `EditorExtension.VersionHistory`; it is not part of a preset. A storage is required.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Enable version history

Load `EditorExtension.VersionHistory` and set a storage in `VersionHistorySettings.Storage`. The following sample stores versions in the browser with `IndexedDbVersionHistoryStorage` and adds the `VersionHistory` toolbar item.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/version-history-enable-version-history/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/version-history-enable-version-history/controller.cs %}
{% endhighlight %}
{% endtabs %}

The `VersionHistory` toolbar item opens the History panel. Its dropdown offers **Save current revision** and **Open version history**.

## Choose a version history storage

| Storage | Use |
| --- | --- |
| `IndexedDbVersionHistoryStorage` | Stores versions in the browser. Not supported with [collaboration](#using-version-history-with-collaboration) |
| `RemoteVersionHistoryStorage` | Stores versions on your server |
| `OfflineQueueVersionHistoryStorage` | Queues saves while offline and sends them when the connection returns |
| Custom | Implement the `VersionHistoryStorage` interface |

## Save a named version

**Save current revision** asks for a name and saves a pinned version. If nothing changed since the last version, no new version is saved.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.ui.versionHistory.createVersion({ name: 'Draft 1' });
```

## Save versions automatically

`AutoSnapshot` saves versions while the user edits.

| Property | Default | Description |
| --- | --- | --- |
| `enable` | `true` | Saves versions automatically |
| `debounceMs` | `3000` | Quiet time, in milliseconds, before a version is saved |
| `maxIntervalMs` | `60000` | Longest time between automatic versions while editing |
| `writer` | `'auto'` | `'auto'` lets one tab or collaborator save automatic versions; `'off'` turns this election off |
| `isWriter` | `null` | Callback that decides whether this client saves automatic versions |

## Limit how many versions are kept

`Retention` prunes automatic versions. Named versions are kept.

| Property | Default | Description |
| --- | --- | --- |
| `enable` | `false` | Turns pruning on |
| `maxAgeMs` | `2592000000` (30 days) | Age of the oldest automatic version kept |
| `maxCount` | `null` | Most automatic versions kept |

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/version-history-limit-how-many-versions-are-kept/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/version-history-limit-how-many-versions-are-kept/controller.cs %}
{% endhighlight %}
{% endtabs %}

## View and restore a version

Select a version in the History panel to view it. While viewing, users can move between the changes. **Restore** replaces the document with the version in one undo step. With `BackupBeforeRestore` set to `true` (default), the current document is saved as a version first.

N> A version can't be restored while track changes is recording.

## Rename, pin and delete versions

From a version's menu, users can rename, pin or delete it.

## Control version history permissions

`CanPerform` receives the action (`'create'`, `'rename'`, `'protect'`, `'delete'`, `'restore'` or `'import'`) and the version. Return `false` to block it; the matching menu items are disabled.

{% tabs %}
{% highlight razor tabtitle="CSHTML" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/version-history-control-version-history-permissi/razor %}
{% endhighlight %}
{% highlight c# tabtitle="Controller.cs" %}
{% include code-snippet/rich-text-editor-sdk/asp-net-mvc/richtexteditor-ui/version-history-control-version-history-permissi/controller.cs %}
{% endhighlight %}
{% endtabs %}

## Manage versions programmatically

`editor.ui.versionHistory` offers `showPanel()`, `hidePanel()`, `togglePanel()`, `createVersion()`, `getVersions()`, `viewVersion()`, `closeVersionView()`, `getVersionHtml()`, `restoreVersion()`, `renameVersion()`, `setVersionPinned()`, `deleteVersions()`, `pruneVersions()`, `exportVersion()`, `importVersion()` and `refresh()`. Most return a promise.

```javascript
var editor = document.getElementById('editor').ej2_instances[0];
editor.ui.versionHistory.getVersions({ limit: 10, namedOnly: true }).then(function (page) {
    console.log(page);
});
```

## Handle version history events

These events are set inside [`VersionHistorySettings`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVersionHistorySettings.html).

| Event | Raised | Arguments |
| --- | --- | --- |
| [`Created`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVersionHistorySettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIVersionHistorySettings_Created) | After a version is saved | `version`, `origin`, `isInteracted` |
| `Restoring` | Before a restore. Set `cancel` to `true` to stop | `id`, `version`, `isInteracted`, `cancel` |
| `Restored` | After a restore | `version`, `backup`, `isInteracted` |
| `Updated` | After a version is renamed or pinned | `version`, `changes`, `origin`, `isInteracted` |
| `Deleted` | After versions are deleted by the user or by retention | `ids`, `reason` (`'user'` or `'retention'`), `origin`, `isInteracted` |
| `OperationFailed` | When a version history operation fails | `operation`, `error` (`name`, `message`), `willRetry`, `id` |

`origin` tells where a change came from: `'local'` (this editor), `'tab'` (another tab of the same browser), `'peer'` (another collaborator) or `'storage'` (the storage).

`RefreshInterval` (default `30000` milliseconds) sets how often the open panel checks for versions saved elsewhere; `0` turns this off.

## Using version history with collaboration

With [real-time collaboration](./real-time-collaboration), every collaborator sees the same version list, and a version saved by one user appears for the others. This needs a storage that every collaborator can read.

### What synchronizes and what is stored

A version has two parts, and they are kept in different places:

| Part | Contents | Where it is kept |
| --- | --- | --- |
| Metadata | ID, name, author, time, pinned state | In the shared Yjs document, so it synchronizes to every collaborator |
| Snapshot | The full document content of the version | Only in the storage you set in `VersionHistorySettings.Storage` |

Yjs synchronizes the version list, not the snapshots. When a user opens or restores a version that another user saved, their editor reads its snapshot from the storage.

### Use a shared storage

Because each user reads snapshots from the storage, every collaborator must use the same storage, backed by a central server. Use `RemoteVersionHistoryStorage`, or `OfflineQueueVersionHistoryStorage` over it so that saves made while offline are sent later. A custom storage works if every collaborator reads the same store.

`IndexedDbVersionHistoryStorage` keeps snapshots in one browser profile. Other users can't read them, so they would see a version in the list but couldn't open it. For this reason a collaborative editor doesn't start version history with a browser-only storage: `OperationFailed` is raised with `operation: 'init'`, `willRetry: false` and an error named `VersionHistoryConfigurationError`, and no versions are saved. Change the storage and create the editor again.

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

@Html.EJS().RichTextEditorUI("editor")
    .Extensions(new EditorExtension[] { EditorExtension.Standard, EditorExtension.Collaboration, EditorExtension.VersionHistory })
    .CollaborationSettings(e => e.Cursor(new { user = new { id = "u1", name = "Alex Morgan", color = "#2563EB" } }))
    .VersionHistorySettings(e => { e.DocumentId("article-42"); e.OperationFailed("onVersionHistorySettingsOperationFailed"); })
    .ToolbarSettings(e => e.Items(new string[] { "Bold", "Italic", "|", "VersionHistory" }))
    .Created("onCreated")
    .Render()

<script>
    var doc = new Y.Doc();

    var provider = new WebsocketProvider('wss://example.com/collab', 'article-42', doc);

    function onVersionHistorySettingsOperationFailed(args) {
        console.error(args.operation, args.error.message, args.willRetry);
    }

    function onCreated() {
        var editor = document.getElementById('editor').ej2_instances[0];
        editor.collaborationSettings.yjs = Y;
        editor.collaborationSettings.fragment = doc.getXmlFragment('prosemirror');
        editor.collaborationSettings.awareness = provider.awareness;
        editor.collaborationSettings.synced = new Promise(function (resolve) { return provider.once('sync', function () { return resolve(); }); });
        editor.versionHistorySettings.storage = new ej.richtexteditorui.OfflineQueueVersionHistoryStorage({
            remote: new ej.richtexteditorui.RemoteVersionHistoryStorage({ baseUrl: 'https://example.com/api/history' })
        });
        editor.dataBind();
    }
</script>
```

Use the same `DocumentId` for every collaborator of a document. When `VersionHistorySettings.User` isn't set, the author of new versions is taken from `CollaborationSettings.Cursor.user`.

### Behavior in collaborative mode

* Version history waits for `Synced` before it saves, lists or restores versions. Set `Synced` so that versions aren't taken from a document that hasn't loaded yet.
* Only one collaborator saves automatic versions at a time (`autoSnapshot.writer: 'auto'`), so several users editing don't create duplicate versions. Named versions can be saved by any user.
* A version saved by another user appears in the list at once, and [`Created`](https://help.syncfusion.com/cr/aspnetmvc-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUIVersionHistorySettings.html#Syncfusion_EJ2_RichTextEditorUI_RichTextEditorUIVersionHistorySettings_Created) is raised with `origin: 'peer'`. Renames, pins and deletions by others raise `Updated` and `Deleted` the same way.
* While a snapshot is still queued offline, only the user who saved it sees the version, marked as pending. Others see it once the snapshot reaches the server.
* Restoring a version replaces the document for everyone, because the restored content synchronizes like any other edit.
* Undo doesn't bring back a deleted version or reverse a rename.
* If the shared Yjs document is lost (for example, the Yjs server doesn't persist it), the first user who opens the document again rebuilds the version list from the storage.

## See also

* [Track changes](./track-changes)
* [Real-time collaboration](./real-time-collaboration)
