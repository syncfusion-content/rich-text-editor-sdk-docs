---
layout: post
title: Version History in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Version History extension in the TypeScript Headless Editor, including snapshot storage, automatic snapshots, restore, retention, and collaboration.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Version History in TypeScript Headless Editor

The `versionHistoryExtension` saves snapshots of the editor document and restores them later. A snapshot holds the document only. Comments, awareness, cursors, and other extension data are not part of a snapshot.

You supply a storage adapter that decides where snapshots are kept. The extension registers no commands. You work with it through the asynchronous API on `editor.storage.versionHistory`, and you build any history list or restore button yourself.

## Register the extension

The `storage` option is required.

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, versionHistoryExtension, IndexedDbVersionHistoryStorage } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        versionHistoryExtension.configure({
            storage: new IndexedDbVersionHistoryStorage('my-app-version-history'),
            documentId: 'project-plan'
        })
    ]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Configure the extension

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `storage` | `VersionHistoryStorage` | None (required) | Persistence adapter. See [Storage adapters](#storage-adapters). |
| `documentId` | `string` | `'default'` | Id of the document whose history this editor shows. Built-in storages keep one history for each id. |
| `getCurrentUser` | `() => VersionHistoryUser \| undefined` | Not set | Returns the user who starts a snapshot. `VersionHistoryUser` has `id` and an optional `name`. It is not read from collaboration awareness. |
| `autoSnapshot` | `AutoSnapshotOptions` | See below | Automatic snapshot settings. |
| `retention` | `RetentionOptions` | See below | Automatic pruning settings. |
| `backupBeforeRestore` | `boolean` | `true` | Saves a backup snapshot before each restore. |
| `onSnapshotCreated` | `(payload) => void` | Not set | Called after a snapshot is saved. |
| `onSnapshotRestored` | `(payload) => void` | Not set | Called after a snapshot is applied. |
| `onSnapshotDeleted` | `(payload) => void` | Not set | Called after a snapshot is deleted. |
| `onSnapshotUpdated` | `(payload) => void` | Not set | Called after `renameSnapshot` or `setProtected` changes a snapshot. |
| `onHistoryChanged` | `(payload) => void` | Not set | Called when the snapshot list changes here, at a collaborator, or on the server. |
| `onPruned` | `(payload) => void` | Not set | Called after a prune pass finishes. |
| `onError` | `(payload) => void` | Not set | Called when initialization, an automatic snapshot, an automatic prune, or publishing a version fails. |

### Automatic snapshots

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `autoSnapshot.enable` | `boolean` | `true` | When `false`, document changes do not schedule snapshots. |
| `autoSnapshot.debounceMs` | `number` | `3000` | Quiet period before an automatic snapshot, in milliseconds. |
| `autoSnapshot.maxIntervalMs` | `number` | `60000` | Longest wait before a changed document is saved. `0` turns off this timer. |
| `autoSnapshot.actions` | `DocumentChangeAction[]` | `['Insertion', 'Deletion', 'Moved', 'Replaced', 'Update', 'Formatting']` | Document actions that schedule a snapshot. |
| `autoSnapshot.writer` | `'auto' \| 'off'` | `'auto'` | Which client writes automatic snapshots. `'off'` stops this editor from writing automatic snapshots and from automatic pruning. Manual snapshots still work. |
| `autoSnapshot.isWriter` | `() => boolean` | Not set | Decides whether this client writes automatic snapshots. It replaces the collaboration election on this client. |

### Retention

Automatic pruning is off by default. You can still call `prune()` yourself.

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `retention.enable` | `boolean` | `false` | Allows pruning after a snapshot is saved. |
| `retention.runAfterSnapshot` | `boolean` | `true` | With `enable`, prunes after each successful save. |
| `retention.maxAgeMs` | `number` | 30 days (`2592000000`) | Deletes unprotected snapshots older than this. |
| `retention.maxCount` | `number` | Not set | After the age pass, keeps at most this many unprotected snapshots. |

Protected snapshots are never deleted by retention. A snapshot with a non-empty label is protected.

```ts
versionHistoryExtension.configure({
    storage: new IndexedDbVersionHistoryStorage('my-app-version-history'),
    getCurrentUser: () => ({ id: 'user-1', name: 'Alice' }),
    autoSnapshot: { debounceMs: 5000, maxIntervalMs: 120000 },
    retention: { enable: true, maxAgeMs: 7 * 24 * 60 * 60 * 1000, maxCount: 50 },
    onSnapshotRestored: ({ restored, backup }) => {
        console.log('Restored', restored.id, 'backup', backup?.id);
    },
    onError: ({ operation, error, willRetry }) => {
        console.error('Version history', operation, 'failed', error, willRetry);
    }
});
```

## Snapshot API

The API is on `editor.storage.versionHistory`. Every method returns a promise. Before the editor is ready, the methods reject.

```ts
import type { VersionHistoryApi } from '@syncfusion/ej2-headless-editor';

const history = editor.storage['versionHistory'] as VersionHistoryApi;
await history.whenReady();
```

| Method | Description |
|--------|-------------|
| `whenReady()` | Resolves when storage, the document provider, and initial content are ready. |
| `createSnapshot(options?)` | Captures and saves the document. `options`: `label`, `protected`. A labeled capture always saves. An unlabeled capture that matches the last saved snapshot returns that snapshot and writes nothing. |
| `getSnapshots(query?)` | Returns a page `{ items, total }` of metadata, newest first. `query`: `limit` (default 50), `offset` (default 0), `labeledOnly`, `protectedOnly`. |
| `getSnapshot(id)` | Returns one snapshot with its document, or `null` when it does not exist. |
| `restoreSnapshot(id, options?)` | Applies a snapshot. `options`: `backup`, `backupLabel`. Returns `{ restored, backup? }`. |
| `renameSnapshot(id, label)` | Sets the label. A non-empty label protects the snapshot. An empty label does not remove protection. |
| `setProtected(id, isProtected)` | Sets whether retention can delete the snapshot. |
| `deleteSnapshot(id)` | Deletes one snapshot. Rejects when the id does not exist. |
| `deleteSnapshots(ids)` | Deletes several snapshots. Stops at the first failure. |
| `prune(now?)` | Deletes unprotected snapshots outside the retention settings. Returns `{ deletedIds, failedId? }`. |
| `exportSnapshot(id)` | Returns a JSON envelope `{ format: 'headless-document', version: 1, snapshot }`, or `null`. |
| `importSnapshot(data, options?)` | Stores an exported snapshot with a new id, unless `options.keepId` is set. Rejects when the envelope is not a version 1 headless document. `options` also accepts `protected`. |

```ts
const snapshot = await history.createSnapshot({ label: 'Before review' });

const page = await history.getSnapshots({ limit: 10, labeledOnly: true });
page.items.forEach((item) => console.log(item.id, item.label, item.source));

await history.restoreSnapshot(snapshot.id);
```

### Snapshot metadata

| Field | Description |
|-------|-------------|
| `id` | Snapshot id. The storage adapter can replace the client id when it saves. |
| `createdAt`, `updatedAt` | Milliseconds since the Unix epoch. |
| `createdBy` | The user from `getCurrentUser`, when set. |
| `label` | User-facing label. Empty when not named. |
| `source` | `'manual'`, `'auto'`, `'safety'`, `'backup'`, or `'import'`. |
| `protected` | When `true`, retention does not delete it. |
| `schemaVersion` | Schema version copied from the document. |
| `pending` | `true` while a collaborative snapshot body is not yet readable by every collaborator. |

`getSnapshot` returns the same fields plus `document`.

### Restore behavior

* With `backupBeforeRestore` on, the editor first saves a backup snapshot. If the backup fails, the document is not changed.
* A restore rejects when the snapshot `schemaVersion` differs from the editor `schemaVersion`.
* `restoreSnapshot` rejects with `RestoreConflictError` when the document changed while the backup was saved. The document stays unchanged and the backup stays stored. Call `restoreSnapshot` again.

## Storage adapters

| Adapter | Constructor | Notes |
|---------|-------------|-------|
| `IndexedDbVersionHistoryStorage` | `new IndexedDbVersionHistoryStorage(databaseName?)` | Keeps snapshots in the browser profile. Default database name `'ej2-headless-version-history'`. Its `sharing` value is `'local'`. |
| `RemoteVersionHistoryStorage` | `new RemoteVersionHistoryStorage({ baseUrl, headers?, watch? })` | Talks to a REST backend. `headers` is an object or a function called for each request. `watch` receives server-pushed list changes. Its `sharing` value is `'shared'`. |
| `OfflineQueueVersionHistoryStorage` | `new OfflineQueueVersionHistoryStorage({ remote, onSync? })` | Wraps a storage and queues saves and deletes while offline. Replays them in order. |

`RemoteVersionHistoryStorage` calls these endpoints, relative to `baseUrl`:

| Method | Path | Purpose |
|--------|------|---------|
| `GET` | `/snapshots?documentId&limit&offset&labeledOnly&protectedOnly` | Metadata page `{ items, total }` without bodies. |
| `GET` | `/snapshots/{id}?documentId=` | One full snapshot. Answers `404` when missing. |
| `PUT` | `/snapshots/{id}?documentId=` | Idempotent save. The response body wins. |
| `DELETE` | `/snapshots/{id}?documentId=` | Deletes a snapshot. Answers `404` when missing. |

```ts
import {
    versionHistoryExtension, RemoteVersionHistoryStorage, OfflineQueueVersionHistoryStorage
} from '@syncfusion/ej2-headless-editor';

versionHistoryExtension.configure({
    storage: new OfflineQueueVersionHistoryStorage({
        remote: new RemoteVersionHistoryStorage({
            baseUrl: 'https://api.example.com/history',
            headers: () => ({ Authorization: 'Bearer ' + getToken() })
        }),
        onSync: (state) => console.log(state.sent, state.pending, state.error)
    }),
    documentId: 'project-plan'
});
```

`getToken` is your own function.

To write a custom adapter, implement `VersionHistoryStorage`. It requires `load`, `loadById`, `save`, `delete`, and `dispose`. `connect`, `disconnect`, `deleteMany`, `sharing`, `whenShared`, and `watch` are optional. An adapter without `sharing` is treated as `'shared'`.

## Use with collaboration

When `collaborationExtension` is registered, it replaces the document provider of version history. Restore then applies the snapshot through the editor document API, so the change reaches every collaborator, and the version list is shared through the collaborative document.

* Use a storage with `sharing: 'shared'`. With a `'local'` storage such as `IndexedDbVersionHistoryStorage`, version history rejects with `VersionHistoryConfigurationError`. The error is not retried. Fix the configuration and create the editor again.
* Automatic snapshots need one writer. With `writer: 'auto'`, the clients elect one writer through awareness. Without awareness that has a `clientID`, and without `isWriter`, automatic snapshots stay off and `onError` receives a message. Election is best effort and not a lock, so two writers can briefly exist after a network partition.
* Pass `synced` to `collaborationExtension` so snapshots are not taken from an unsynchronized document.
* `getSnapshot`, `restoreSnapshot`, and `exportSnapshot` reject with `VersionUnavailableError` for a listed version whose body cannot be read. Its `reason` is `'pending'` (not yet readable by every collaborator) or `'missing'` (not in storage).

```ts
import * as Y from 'yjs';
import {
    HeadlessEditor, collaborationExtension, versionHistoryExtension, RemoteVersionHistoryStorage
} from '@syncfusion/ej2-headless-editor';

const ydoc = new Y.Doc();

const editor = HeadlessEditor.create({
    extensions: [
        versionHistoryExtension.configure({
            storage: new RemoteVersionHistoryStorage({ baseUrl: 'https://api.example.com/history' }),
            documentId: 'project-plan'
        }),
        collaborationExtension.configure({
            yjs: Y,
            fragment: ydoc.getXmlFragment('prosemirror')
        })
    ]
});
```

See [Real-Time Collaboration](./real-time-collaboration.md).

## Events

Use the option callbacks, or subscribe with `editor.on()` and the exported constants.

| Event name | Constant | Option callback | Payload |
|------------|----------|-----------------|---------|
| `versionSnapshotCreated` | `VERSION_SNAPSHOT_CREATED` | `onSnapshotCreated` | `{ snapshot }` (metadata only) |
| `versionSnapshotRestored` | `VERSION_SNAPSHOT_RESTORED` | `onSnapshotRestored` | `{ restored, backup? }` |
| `versionSnapshotDeleted` | `VERSION_SNAPSHOT_DELETED` | `onSnapshotDeleted` | `{ id }` |
| `versionSnapshotUpdated` | `VERSION_SNAPSHOT_UPDATED` | `onSnapshotUpdated` | `{ snapshot, changes }` where `changes` lists `'label'` and `'protected'` |
| `versionHistoryPruned` | `VERSION_HISTORY_PRUNED` | `onPruned` | `{ deletedIds, failedId? }` |
| `versionHistoryError` | `VERSION_HISTORY_ERROR` | `onError` | `{ operation, error, willRetry }`, where `operation` is `'init'`, `'autoSnapshot'`, `'prune'`, or `'publish'` |
| `versionHistoryChanged` | `VERSION_HISTORY_CHANGED` | `onHistoryChanged` | `{ origin, changes, gap? }` |

* `versionSnapshotUpdated` does not fire when a call changes nothing.
* `versionHistoryPruned` fires after every prune pass, including one that deleted nothing.
* In `versionHistoryChanged`, `origin` is `'local'` (this editor), `'peer'` (a collaborator), or `'storage'` (server push through the storage `watch()`). Each change has `type` (`'created'`, `'updated'`, or `'deleted'`), `id`, and `snapshot` metadata for created and updated. When `gap` is `true`, reload the list instead of patching it.
* `'publish'` errors are reported only while the history is shared through collaboration.

## Commands

Not documented. The extension registers no commands. Use the snapshot API.

## Keyboard shortcuts

Not documented. The extension defines no keyboard shortcuts.
