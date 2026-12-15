---
layout: post
title: Track Changes in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Track Changes extension in the TypeScript Headless Editor, including recording edits, accepting and rejecting changes, storage queries, and events.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Track Changes in TypeScript Headless Editor

The `trackChangesExtension` records user edits as pending changes instead of applying them silently. A reviewer can then accept or reject each change. Inserted text is kept as proposed content, deleted text stays visible until the deletion is accepted, and formatting and attribute edits are recorded as changes.

Pending changes are part of the document. Text carries the `trackedInsertion`, `trackedDeletion`, and `trackedFormat` marks, and nodes carry tracking attributes. Because the document holds them, [real-time collaboration](./real-time-collaboration.md) synchronizes pending changes with the content, and every collaborator sees the same list. The extension is not part of the basic preset. Register it yourself.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, trackChangesExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [trackChangesExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

Tracking is off by default. Turn it on with the `enabled` option or the `enableTrackChanges` command.

## Configure the extension

All options are optional.

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `author` | `string` | `'unknown'` | Author id stamped on new changes. Show display names from your own user data. |
| `enabled` | `boolean` | `false` | Records edits from the start. The editor reads it once. Change it later with the enable and disable commands. |
| `nodeTypeChanges` | `string[]` | `[]` | Text block types that can change type as one pending change, for example `['paragraph', 'heading']`. List both the source and the target type. A change outside the list is not tracked as a type change. |
| `trackedAttributes` | `string[]` | See below | Node attributes whose changes are tracked. Pass a list to replace the default. |
| `ignoredMarks` | `string[]` | `['commentThread']` | Mark types whose changes are never tracked as format changes. |
| `resolutionSettleMs` | `number` | `100` | With collaboration, the wait in milliseconds before an accept or reject is applied, so concurrent decisions from other reviewers arrive first. Ignored without collaboration. |
| `onTrackingChangeRecorded` | `(payload) => void` | Not set | Called when an edit is recorded as pending changes. |
| `onTrackingChangeResolved` | `(result) => void` | Not set | Called when an accept or reject finishes, including a refused one. |

The default `trackedAttributes` list is `align`, `indent`, `lineHeight`, `level`, `listStyleType`, `order`, `start`, `checked`, `collapsed`, `language`, `variant`, `width`, `height`, `alt`, `title`, `caption`, `display`, `wrap`, `backgroundColor`, `color`, `fontSize`, `fontFamily`, `colspan`, and `rowspan`. Extend the list for attributes on custom nodes.

```ts
import { HeadlessEditor, trackChangesExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        trackChangesExtension.configure({
            author: 'user-1',
            enabled: true,
            nodeTypeChanges: ['paragraph', 'heading'],
            onTrackingChangeRecorded: (payload) => {
                console.log('Recorded', payload.operations.length, 'change(s) by', payload.author);
            },
            onTrackingChangeResolved: (result) => {
                console.log(result.action, result.resolvedChangeIds);
            }
        })
    ]
});
```

## Commands

| Command | Payload | Description |
|---------|---------|-------------|
| `enableTrackChanges()` | None | Starts recording user edits. |
| `disableTrackChanges()` | None | Stops recording. Existing pending changes stay. |
| `acceptTrackedChanges(payload)` | `{ ids: string[] }` | Keeps the proposed content of the listed changes. |
| `rejectTrackedChanges(payload)` | `{ ids: string[] }` | Restores the original content of the listed changes. |
| `acceptAllTrackChanges()` | None | Accepts every pending change. |
| `rejectAllTrackChanges()` | None | Rejects every pending change. |

The list commands resolve all pending ids in one transaction, so one undo step reverts them. They ignore ids that are not pending, and they do nothing when the `ids` array is empty or none of the ids is pending.

```ts
editor.commands.enableTrackChanges();

// ...the user edits the document...

const pending = editor.storage['trackChanges'].getTrackedChanges();
editor.commands.acceptTrackedChanges({ ids: [pending[0].id] });

editor.commands.rejectAllTrackChanges();
editor.commands.disableTrackChanges();
```

When the command name comes from your own code, call `editor.execute('acceptTrackedChanges', { ids })` instead.

## Read pending changes

`editor.storage.trackChanges` is the read surface. Cast it to `TrackChangesStorage` for types.

| Member | Type | Description |
|--------|------|-------------|
| `pending` | `ChangeOperation[]` | Pending changes found in the document, in document order. Recomputed from the document state. |
| `author` | `string \| undefined` | Author stamped on new changes. |
| `enabled` | `boolean` | Whether edits are recorded now. |
| `lastResult` | `TrackingResolutionResult \| undefined` | The latest accept or reject outcome. |
| `getTrackedChanges()` | `ChangeOperation[]` | Copies of all pending changes. |
| `getTrackedChange(id)` | `ChangeOperation \| undefined` | One change by id. |
| `getTrackedChangesByAuthor(author)` | `ChangeOperation[]` | Changes by one author. The match is exact and case-sensitive. |
| `getTrackedChangesByType(type)` | `ChangeOperation[]` | Changes of one type. `type` is `'insert'`, `'delete'`, `'replace'`, `'mark'`, `'attribute'`, or `'structure'`. Throws an `Error` for any other value. |

```ts
import type { TrackChangesStorage } from '@syncfusion/ej2-headless-editor';

const storage = editor.storage['trackChanges'] as TrackChangesStorage;
const insertions = storage.getTrackedChangesByType('insert');
const byAlice = storage.getTrackedChangesByAuthor('user-1');
```

Every `ChangeOperation` has an `id`, a `type`, an optional `groupId`, and an optional `metadata` object. The author is in `metadata.author`.

## Events

Use the option callbacks, or subscribe with `editor.on()` and the exported constants.

| Event name | Constant | Option callback | Payload |
|------------|----------|-----------------|---------|
| `trackingChangeRecorded` | `TRACKING_CHANGE_RECORDED` | `onTrackingChangeRecorded` | `{ operations, author?, capturedAt }` |
| `trackingChangeResolved` | `TRACKING_CHANGE_RESOLVED` | `onTrackingChangeResolved` | `{ action, applied, resolvedChangeIds, failures, droppedChangeIds }` |
| `trackingUnsupported` | `TRACKING_UNSUPPORTED` | None | `{ kind }` |
| `trackingConflict` | `TRACKING_CONFLICT` | None | `{ changeId, reason }` |

* `trackingChangeResolved` fires for every accept or reject, including a refused one. `applied` is `true` when every requested change was resolved. `failures` lists `{ changeId, reason }` for changes that were not.
* `trackingUnsupported` fires when an edit is of a kind the extension cannot track (`split`, `merge`, `move`, or `structure`). The edit is applied without tracking.
* `trackingConflict` fires when a resolution is refused and the document is left unchanged.

```ts
import { TRACKING_UNSUPPORTED } from '@syncfusion/ej2-headless-editor';

editor.on<{ kind: string }>(TRACKING_UNSUPPORTED, (payload) => {
    console.warn('Edit applied without tracking:', payload.kind);
});
```

Remote edits and remote accepts or rejects change the document without firing `trackingChangeRecorded`. To keep a review panel current in a collaborative editor, also listen to `documentChanged`, as the demo does.

## Keyboard shortcuts

Not documented. The extension defines no keyboard shortcuts.

## Build a review panel

The demo panel reads `editor.storage.trackChanges.pending`, groups the operations by `groupId`, and calls `editor.execute('acceptTrackedChanges', { ids })` or `editor.execute('rejectTrackedChanges', { ids })` from its buttons. Its enable switch calls `enableTrackChanges` or `disableTrackChanges` based on `storage.enabled`. It re-renders from the two option callbacks.
