---
layout: post
title: Track Changes in Angular Modern Rich Text Editor | Syncfusion
description: Learn how to record edits as tracked changes and accept or reject them, use the Changes panel and control permissions in the Angular Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Track Changes in Angular Modern Rich Text Editor

Track changes records insertions, deletions and formatting changes as suggestions, with the author and time of each. Reviewers then accept or reject them. The toolbar and panel call rejecting a change **Discard**; the API and events call it reject. Load `trackChangesExtension`; it is not part of a preset.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Enable track changes

Load `trackChangesExtension`, set the current user in `trackChangesSettings.user`, and add the `TrackChanges` toolbar item. Turn on **Track Changes** from the item's menu, then edit the content to record changes.

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/track-changes-enable-track-changes/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/track-changes-enable-track-changes/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/track-changes-enable-track-changes" %}

The `TrackChanges` toolbar item opens a menu with:

* A **Track Changes** switch that turns recording on or off. Shortcut: Ctrl + Shift + Y (Cmd + Shift + Y on macOS).
* **Accept All** and **Discard All**.
* **Accept Selected** and **Discard Selected**, for the changes in the selection.
* **View Changes**, which opens the Changes panel in the sidebar.

## View changes in the Changes panel

The Changes panel lists each change as a card with its author and time. Users can accept or discard a change from its card.

## Configure track changes settings

| Property | Default | Description |
| --- | --- | --- |
| `user` | `null` | The current user: `id`, and optional `name`, `color` and `avatarUrl` |
| `canResolve` | `null` | Callback that returns `false` to block accepting or discarding a change |
| `nodeTypeChanges` | `['paragraph', 'heading', 'blockquote', 'codeBlock']` | Block types whose type changes are tracked |
| `trackedAttributes` | `null` | Attributes whose changes are tracked |
| `ignoredMarks` | `['commentThread']` | Marks whose changes are not tracked |

`nodeTypeChanges`, `trackedAttributes` and `ignoredMarks` are read when the editor is created. Author names, photos and colors can also come from `mentionSettings.dataSource`.

## Accept or reject changes programmatically

Use `editor.ui.trackChanges` when `trackChangesExtension` is loaded.

| Method | Description |
| --- | --- |
| `enableTrackChanges()`, `disableTrackChanges()` | Turns recording on or off |
| `getTrackedChanges(filter?)` | Returns the pending changes, optionally filtered by `author`, `type` or `ids` |
| `acceptTrackedChanges(ids)`, `rejectTrackedChanges(ids)` | Accepts or rejects the listed changes |
| `acceptAllTrackedChanges()`, `rejectAllTrackedChanges()` | Accepts or rejects every change |
| `acceptSelectedTrackedChanges()`, `rejectSelectedTrackedChanges()` | Accepts or rejects the changes in the selection, as one undo step |
| `showChangesPanel()`, `hideChangesPanel()` | Opens or closes the Changes panel |

Accept every change by one author:

```typescript
// `editor` is the RichTextEditorUIComponent instance (`this.editorObj`) created earlier on this page.
const ids: string[] = editor.ui.trackChanges.getTrackedChanges({ author: 'u2' }).map((change) => change.id);
editor.ui.trackChanges.acceptTrackedChanges(ids);
```

## Control who can resolve changes

`canResolve` receives the change and the action (`'accept'` or `'reject'`).

{% tabs %}
{% highlight ts tabtitle="app.component.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/track-changes-control-who-can-resolve-changes/src/app.component.ts %}
{% endhighlight %}

{% highlight ts tabtitle="main.ts" %}
{% include code-snippet/rich-text-editor-sdk/angular/richtexteditor-ui/track-changes-control-who-can-resolve-changes/src/main.ts %}
{% endhighlight %}
{% endtabs %}

{% previewsample "https://help.syncfusion.com/samples/rich-text-editor-sdk/angular/richtexteditor-ui/track-changes-control-who-can-resolve-changes" %}

## Handle track changes events

These events are set inside `trackChangesSettings`.

| Event | Raised | Arguments |
| --- | --- | --- |
| `changeRecorded` | When the local user's edit is recorded | `changes`, `author` |
| `changeResolving` | Before changes are accepted or rejected. Set `cancel` to `true` to stop | `ids`, `all`, `action`, `changes`, `isInteracted`, `cancel` |
| `changeResolved` | After changes are accepted or rejected | `action`, `resolvedIds`, `failures`, `droppedIds`, `isInteracted` |

## Using track changes with collaboration

Track changes works with [real-time collaboration](./real-time-collaboration) without extra configuration. Load `trackChangesExtension` next to `collaborationExtension` and give each user their own `trackChangesSettings.user`.

```typescript
import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, collaborationExtension, trackChangesExtension,
    RichTextEditorUIModel, CollaborationSettingsModel, TrackChangesSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';

const doc: Y.Doc = new Y.Doc();

const provider: WebsocketProvider = new WebsocketProvider('wss://example.com/collab', 'article-42', doc);

const user = { id: 'u1', name: 'Alex Morgan', color: '#2563EB' };

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [collaborationSettings]='collaborationSettings'
            [trackChangesSettings]='trackChangesSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension, collaborationExtension, trackChangesExtension];

    public collaborationSettings: CollaborationSettingsModel = {
        yjs: Y,
        fragment: doc.getXmlFragment('prosemirror'),
        awareness: provider.awareness,
        cursor: { user: user }
    };

    public trackChangesSettings: TrackChangesSettingsModel = {
        user: user
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'TrackChanges'] };
}
```

### How tracked changes synchronize

Tracked changes are stored in the document itself: an insertion, a deletion or a formatting change is a mark or attribute on the content it affects, with its author and time. There is no separate store for them. Because Yjs synchronizes the document, each change reaches other users in the same update as the edit, and a user who joins later sees every pending change with the document.

Tracked changes are also persisted with the document: whatever stores your shared Yjs document stores the pending changes too. No other storage is needed.

### How collaborative tracking differs from standalone use

| | Standalone | With collaboration |
| --- | --- | --- |
| Changes recorded | The local user's edits | Each user's editor records only that user's edits. Changes received from other users are shown, not recorded again |
| Changes panel | The local user's changes | Every user's changes, each with its author's name and color |
| Recording switch | Turns recording on or off for the editor | Turns recording on or off for the local user only. It is not shared, so users who need review should each have it on |
| Accept and discard | Applied at once | Applied for everyone. When two users accept or discard the same change at the same time, one decision wins and every user ends with the same result. The decision is applied after a short delay so that concurrent decisions can settle |
| `changeRecorded` | Raised for each recorded edit | Raised only for the local user's edits, not for changes received from others |
| Undo and redo | Undoes the user's edits | Undoes only the local user's own edits |

`canResolve` runs on each user's own editor, so it controls what that user can accept or discard from their editor. It is not a server-side check.

N> Tracking of block type changes (`nodeTypeChanges`) has not been verified with several users editing at once.

## See also

* [Comments](./comments)
* [Version history](./version-history)
* [Real-time collaboration](./real-time-collaboration)
