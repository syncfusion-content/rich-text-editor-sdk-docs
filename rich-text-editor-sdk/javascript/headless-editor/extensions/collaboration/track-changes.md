---
layout: post
title: Track Changes in JavaScript Headless Editor | Syncfusion
description: Learn how to configure the Track Changes extension in the JavaScript Headless Editor, including recording edits, accepting or rejecting changes, and events.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Track Changes in JavaScript Headless Editor

The `trackChangesExtension` records user edits as pending changes instead of applying them silently. A reviewer can then accept or reject each change. Inserted text is kept as proposed content, deleted text stays visible until the deletion is accepted, and formatting and attribute edits are recorded as changes.

Pending changes are part of the document. Text carries the `trackedInsertion`, `trackedDeletion`, and `trackedFormat` marks, and nodes carry tracking attributes. Because the document holds them, [real-time collaboration](./real-time-collaboration.md) synchronizes pending changes with the content, and every collaborator sees the same list. The extension is not part of the basic preset. Register it yourself.

## Register the extension

```html
<div id="editor"></div>
```

```js
var editor = ej.headlesseditor.HeadlessEditor.create({
  extensions: [ej.headlesseditor.basicExtensions, ej.headlesseditor.trackChangesExtension]
});

editor.mount(document.getElementById('editor'));
```

Tracking is off by default. Turn it on with the `enabled` option or the `enableTrackChanges` command.

## Configure the extension

All options are optional.

| Option | Default | Description |
|--------|---------|-------------|
| `author` | `'unknown'` | Author id stamped on new changes. Show display names from your own user data. |
| `enabled` | `false` | Records edits from the start. The editor reads it once. Change it later with the enable and disable commands. |
| `nodeTypeChanges` | `[]` | Array of text block types that can change type as one pending change, for example `['paragraph', 'heading']`. List both the source and the target type. A change outside the list is not tracked as a type change. |
| `trackedAttributes` | See below | Array of node attributes whose changes are tracked. Pass a list to replace the default. |
| `ignoredMarks` | `['commentThread']` | Array of mark types whose changes are never tracked as format changes. |
| `resolutionSettleMs` | `100` | With collaboration, the wait in milliseconds before an accept or reject is applied, so concurrent decisions from other reviewers arrive first. Ignored without collaboration. |
| `onTrackingChangeRecorded` | Not set | Called when an edit is recorded as pending changes. |
| `onTrackingChangeResolved` | Not set | Called when an accept or reject finishes, including a refused one. |

The default `trackedAttributes` list is `align`, `indent`, `lineHeight`, `level`, `listStyleType`, `order`, `start`, `checked`, `collapsed`, `language`, `variant`, `width`, `height`, `alt`, `title`, `caption`, `display`, `wrap`, `backgroundColor`, `color`, `fontSize`, `fontFamily`, `colspan`, and `rowspan`. Extend the list for attributes on custom nodes.

```js
var editor = ej.headlesseditor.HeadlessEditor.create({
  extensions: [
    ej.headlesseditor.basicExtensions,
    ej.headlesseditor.trackChangesExtension.configure({
      author: 'user-1',
      enabled: true,
      nodeTypeChanges: ['paragraph', 'heading'],
      onTrackingChangeRecorded: function (payload) {
        console.log('Recorded', payload.operations.length, 'change(s) by', payload.author);
      },
      onTrackingChangeResolved: function (result) {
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
| `acceptTrackedChanges(payload)` | `{ ids }` (array of change ids) | Keeps the proposed content of the listed changes. |
| `rejectTrackedChanges(payload)` | `{ ids }` (array of change ids) | Restores the original content of the listed changes. |
| `acceptAllTrackChanges()` | None | Accepts every pending change. |
| `rejectAllTrackChanges()` | None | Rejects every pending change. |

The list commands resolve all pending ids in one transaction, so one undo step reverts them. They ignore ids that are not pending, and they do nothing when the `ids` array is empty or none of the ids is pending.

```js
editor.commands.enableTrackChanges();

// ...the user edits the document...

var pending = editor.storage['trackChanges'].getTrackedChanges();
editor.commands.acceptTrackedChanges({ ids: [pending[0].id] });

editor.commands.rejectAllTrackChanges();
editor.commands.disableTrackChanges();
```

When the command name comes from your own code, call `editor.execute('acceptTrackedChanges', { ids })` instead.

## Read pending changes

`editor.storage.trackChanges` is the read surface.

| Member | Description |
|--------|-------------|
| `pending` | Pending changes found in the document, in document order. Recomputed from the document state. |
| `author` | Author stamped on new changes. It can be `undefined`. |
| `enabled` | Whether edits are recorded now. |
| `lastResult` | The latest accept or reject outcome, or `undefined` before the first one. |
| `getTrackedChanges()` | Copies of all pending changes. |
| `getTrackedChange(id)` | One change by id, or `undefined`. |
| `getTrackedChangesByAuthor(author)` | Changes by one author. The match is exact and case-sensitive. |
| `getTrackedChangesByType(type)` | Changes of one type. `type` is `'insert'`, `'delete'`, `'replace'`, `'mark'`, `'attribute'`, or `'structure'`. Throws an `Error` for any other value. |

```js
var storage = editor.storage['trackChanges'];
var insertions = storage.getTrackedChangesByType('insert');
var byAlice = storage.getTrackedChangesByAuthor('user-1');
```

Every `ChangeOperation` has an `id`, a `type`, an optional `groupId`, and an optional `metadata` object. The author is in `metadata.author`.

## Events

Use the option callbacks, or subscribe with `editor.on()` and the exported constants.

| Event name | Constant | Option callback | Payload |
|------------|----------|-----------------|---------|
| `trackingChangeRecorded` | `TRACKING_CHANGE_RECORDED` | `onTrackingChangeRecorded` | `TrackingChangeRecordedPayload` |
| `trackingChangeResolved` | `TRACKING_CHANGE_RESOLVED` | `onTrackingChangeResolved` | `TrackingResolutionResult` |
| `trackingUnsupported` | `TRACKING_UNSUPPORTED` | None | `TrackingUnsupportedPayload` |
| `trackingConflict` | `TRACKING_CONFLICT` | None | `TrackingConflictPayload` |

* `trackingChangeResolved` fires for every accept or reject, including a refused one. `applied` is `true` when every requested change was resolved. `failures` lists `{ changeId, reason }` for changes that were not.
* `trackingUnsupported` fires when an edit is of a kind the extension cannot track (`split`, `merge`, `move`, or `structure`). The edit is applied without tracking.
* `trackingConflict` fires when a resolution is refused and the document is left unchanged.

```js
editor.on(ej.headlesseditor.TRACKING_UNSUPPORTED, function (payload) {
  console.warn('Edit applied without tracking:', payload.kind);
});
```
