---
layout: post
title: Version History in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to save, view, compare and restore document versions with storage, automatic snapshots and retention in the Angular Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Version History in Angular Modern Rich Text Editor

Version history saves snapshots of the document, called versions, so users can review earlier versions and restore one. The toolbar calls a version saved by name a revision. Load `versionHistoryExtension`; it is not part of a preset. A storage is required.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Enable version history

Load `versionHistoryExtension` and set a storage in `versionHistorySettings.storage`. The following sample stores versions in the browser with `IndexedDbVersionHistoryStorage` and adds the `VersionHistory` toolbar item.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/version-history-enable-version-history/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/version-history-enable-version-history/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/version-history-enable-version-history" %}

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

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
editor.ui.versionHistory.createVersion({ name: 'Draft 1' });
```

## Save versions automatically

`autoSnapshot` saves versions while the user edits.

| Property | Default | Description |
| --- | --- | --- |
| `enable` | `true` | Saves versions automatically |
| `debounceMs` | `3000` | Quiet time, in milliseconds, before a version is saved |
| `maxIntervalMs` | `60000` | Longest time between automatic versions while editing |
| `writer` | `'auto'` | `'auto'` lets one tab or collaborator save automatic versions; `'off'` turns this election off |
| `isWriter` | `null` | Callback that decides whether this client saves automatic versions |

## Limit how many versions are kept

`retention` prunes automatic versions. Named versions are kept.

| Property | Default | Description |
| --- | --- | --- |
| `enable` | `false` | Turns pruning on |
| `maxAgeMs` | `2592000000` (30 days) | Age of the oldest automatic version kept |
| `maxCount` | `null` | Most automatic versions kept |

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/version-history-limit-how-many-versions-are-kept/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/version-history-limit-how-many-versions-are-kept/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/version-history-limit-how-many-versions-are-kept" %}

## View and restore a version

Select a version in the History panel to view it. While viewing, users can move between the changes. **Restore** replaces the document with the version in one undo step. With `backupBeforeRestore` set to `true` (default), the current document is saved as a version first.

N> A version can't be restored while track changes is recording.

## Rename, pin and delete versions

From a version's menu, users can rename, pin or delete it.

## Control version history permissions

`canPerform` receives the action (`'create'`, `'rename'`, `'protect'`, `'delete'`, `'restore'` or `'import'`) and the version. Return `false` to block it; the matching menu items are disabled.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/version-history-control-version-history-permissi/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/version-history-control-version-history-permissi/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/version-history-control-version-history-permissi" %}

## Manage versions programmatically

`editor.ui.versionHistory` offers `showPanel()`, `hidePanel()`, `togglePanel()`, `createVersion()`, `getVersions()`, `viewVersion()`, `closeVersionView()`, `getVersionHtml()`, `restoreVersion()`, `renameVersion()`, `setVersionPinned()`, `deleteVersions()`, `pruneVersions()`, `exportVersion()`, `importVersion()` and `refresh()`. Most return a promise.

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
editor.ui.versionHistory.getVersions({ limit: 10, namedOnly: true }).then((page) => {
    console.log(page);
});
```

## Handle version history events

These events are set inside `versionHistorySettings`.

| Event | Raised | Arguments |
| --- | --- | --- |
| `created` | After a version is saved | `version`, `origin`, `isInteracted` |
| `restoring` | Before a restore. Set `cancel` to `true` to stop | `id`, `version`, `isInteracted`, `cancel` |
| `restored` | After a restore | `version`, `backup`, `isInteracted` |
| `updated` | After a version is renamed or pinned | `version`, `changes`, `origin`, `isInteracted` |
| `deleted` | After versions are deleted by the user or by retention | `ids`, `reason` (`'user'` or `'retention'`), `origin`, `isInteracted` |
| `operationFailed` | When a version history operation fails | `operation`, `error` (`name`, `message`), `willRetry`, `id` |

`origin` tells where a change came from: `'local'` (this editor), `'tab'` (another tab of the same browser), `'peer'` (another collaborator) or `'storage'` (the storage).

`refreshInterval` (default `30000` milliseconds) sets how often the open panel checks for versions saved elsewhere; `0` turns this off.

## Using version history with collaboration

With [real-time collaboration](./real-time-collaboration), every collaborator sees the same version list, and a version saved by one user appears for the others. This needs a storage that every collaborator can read.

### What synchronizes and what is stored

A version has two parts, and they are kept in different places:

| Part | Contents | Where it is kept |
| --- | --- | --- |
| Metadata | ID, name, author, time, pinned state | In the shared Yjs document, so it synchronizes to every collaborator |
| Snapshot | The full document content of the version | Only in the storage you set in `versionHistorySettings.storage` |

Yjs synchronizes the version list, not the snapshots. When a user opens or restores a version that another user saved, their editor reads its snapshot from the storage.

### Use a shared storage

Because each user reads snapshots from the storage, every collaborator must use the same storage, backed by a central server. Use `RemoteVersionHistoryStorage`, or `OfflineQueueVersionHistoryStorage` over it so that saves made while offline are sent later. A custom storage works if every collaborator reads the same store.

`IndexedDbVersionHistoryStorage` keeps snapshots in one browser profile. Other users can't read them, so they would see a version in the list but couldn't open it. For this reason a collaborative editor doesn't start version history with a browser-only storage: `operationFailed` is raised with `operation: 'init'`, `willRetry: false` and an error named `VersionHistoryConfigurationError`, and no versions are saved. Change the storage and create the editor again.

```typescript
import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, collaborationExtension, versionHistoryExtension,
    RemoteVersionHistoryStorage, OfflineQueueVersionHistoryStorage, RichTextEditorUIModel,
    CollaborationSettingsModel, VersionHistorySettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';

const doc: Y.Doc = new Y.Doc();

const provider: WebsocketProvider = new WebsocketProvider('wss://example.com/collab', 'article-42', doc);

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [collaborationSettings]='collaborationSettings'
            [versionHistorySettings]='versionHistorySettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension, collaborationExtension, versionHistoryExtension];

    public collaborationSettings: CollaborationSettingsModel = {
        yjs: Y,
        fragment: doc.getXmlFragment('prosemirror'),
        awareness: provider.awareness,
        cursor: { user: { id: 'u1', name: 'Alex Morgan', color: '#2563EB' } },
        synced: new Promise<void>((resolve) => provider.once('sync', () => resolve()))
    };

    public versionHistorySettings: VersionHistorySettingsModel = {
        storage: new OfflineQueueVersionHistoryStorage({
            remote: new RemoteVersionHistoryStorage({ baseUrl: 'https://example.com/api/history' })
        }),
        documentId: 'article-42',
        operationFailed: (args) => {
            console.error(args.operation, args.error.message, args.willRetry);
        }
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'VersionHistory'] };
}
```

Use the same `documentId` for every collaborator of a document. When `versionHistorySettings.user` isn't set, the author of new versions is taken from `collaborationSettings.cursor.user`.

### Behavior in collaborative mode

* Version history waits for `synced` before it saves, lists or restores versions. Set `synced` so that versions aren't taken from a document that hasn't loaded yet.
* Only one collaborator saves automatic versions at a time (`autoSnapshot.writer: 'auto'`), so several users editing don't create duplicate versions. Named versions can be saved by any user.
* A version saved by another user appears in the list at once, and `created` is raised with `origin: 'peer'`. Renames, pins and deletions by others raise `updated` and `deleted` the same way.
* While a snapshot is still queued offline, only the user who saved it sees the version, marked as pending. Others see it once the snapshot reaches the server.
* Restoring a version replaces the document for everyone, because the restored content synchronizes like any other edit.
* Undo doesn't bring back a deleted version or reverse a rename.
* If the shared Yjs document is lost (for example, the Yjs server doesn't persist it), the first user who opens the document again rebuilds the version list from the storage.

## See also

* [Track changes](./track-changes)
* [Real-time collaboration](./real-time-collaboration)
