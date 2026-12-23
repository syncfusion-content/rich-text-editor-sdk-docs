---
layout: post
title: Collaboration in ASP.NET Core Modern Rich Text Editor | Syncfusion
description: Learn how to let several users edit the same document at once with Yjs, remote cursors and collaborators bar in the ASP.NET Core Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Real-Time Collaboration in ASP.NET Core Modern Rich Text Editor

Real-time collaboration lets several users edit the same document at the same time. The editor uses [Yjs](https://yjs.dev) to merge the edits; you provide the Yjs document and a provider that connects users, such as `y-websocket`. Load `EditorExtension.Collaboration`; it is not part of a preset.

N> The samples on this page assume the package, a theme and the component are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Set up real-time collaboration with Yjs

Install `yjs` and a provider, then pass the Yjs module and a shared XML fragment to [CollaborationSettings](https://help.syncfusion.com/cr/aspnetcore-js2/Syncfusion.EJ2.RichTextEditorUI.RichTextEditorUICollaborationSettingsBuilder.html). Supported Yjs versions are `13.5.38` and later 13.x releases; Yjs 14 is not supported. The provider also needs a matching server, such as a `y-websocket` server; see your provider's documentation to run one.

```bash
npm install yjs y-websocket
```

```cshtml
@using Syncfusion.EJ2.RichTextEditorUI

<ejs-richtexteditorui id="editor"
    extensions="@(new EditorExtension[] { EditorExtension.Standard, EditorExtension.Collaboration })"
    created="onCreated">
    <e-richtexteditorui-collaborationsettings cursor="@(new { user = new { id = "u1", name = "Alex Morgan", color = "#2563EB" } })"></e-richtexteditorui-collaborationsettings>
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

## Configure collaboration settings

| Property | Default | Description |
| --- | --- | --- |
| `Yjs` | `null` | Your Yjs module. Required |
| `Fragment` | `null` | The shared `Y.XmlFragment`. Required |
| `Awareness` | `null` | The presence channel, such as `provider.awareness`. Needed for cursors and the collaborators bar |
| `Cursor` | `null` | The local user (`User`: `id`, `name`, `color`) and options for showing other users' cursors. Use your application's stable user ID as `id` |
| `AvatarPosition` | `'Right'` | Alignment of the collaborators bar: `'Left'`, `'Center'` or `'Right'` |
| `MaxVisibleUsers` | `3` | Avatars shown before the rest move into a `+N` menu |
| `Synced` | `null` | A promise that resolves when the provider finishes its first sync |
| `Comments` | `false` | Shares comment threads through the Yjs document. Needs `EditorExtension.Comments` |

Every user who edits the same document must use the same server URL and room name (`'article-42'` in the sample) and the same `Fragment` name.

## Show remote user cursors

With `Awareness` and `Cursor` set, each user's cursor and selection appear to the others in that user's color, with their name.

## Show active collaborators

With `Awareness` set, a bar above the toolbar shows an avatar for each user editing the document: their picture, or their initials in their color. Each user's name, color and picture come from the `user` field of their awareness state.

## Use undo and redo while collaborating

Undo and redo affect only the local user's own edits.

## Combine collaboration with comments, track changes and version history

Each feature keeps its standalone settings and gains collaborative behavior when `EditorExtension.Collaboration` is loaded. They differ in what Yjs synchronizes and in what you must store yourself:

| Feature | Synchronized through Yjs | Stored by | What you configure |
| --- | --- | --- | --- |
| [Comments](./comments#using-comments-with-collaboration) | Anchors (in the content), threads, messages and status | The shared Yjs document only | `comments: true`, and persistence on your Yjs server if comments must outlast the session |
| [Track changes](./track-changes#using-track-changes-with-collaboration) | Pending changes, as part of the content | The shared Yjs document, with the content | Nothing extra |
| [Version history](./version-history#using-version-history-with-collaboration) | The version list (metadata) only | Snapshots: your version history storage | A shared storage, such as `RemoteVersionHistoryStorage`. A browser-only storage is not supported |

Yjs synchronizes the shared document between connected users; it doesn't store it. Whatever must survive a server restart or the end of a session (the content, comments and tracked changes) is kept only if your Yjs provider or server persists the document.

Set `Synced` when you use comments or version history: comments can't be changed, and versions aren't saved, listed or restored, until it resolves.

## Troubleshoot real-time collaboration

| Problem | Cause and fix |
| --- | --- |
| An error names a missing Yjs member and the supported range | The installed Yjs version is outside `>=13.5.38 <14.0.0`. Install a supported 13.x version |
| An error says the fragment comes from another Yjs copy | The page loads two copies of Yjs. Make sure your bundler resolves `yjs` to a single copy, and pass that module as `Yjs` |
| One user's editor becomes read-only and stops syncing, with a console warning | The shared document contains content that this user's editor can't represent, because it loads fewer or different extensions. Load the same extensions on every client |
| Users don't see each other's changes | The clients use a different server URL, room name or `Fragment` name, or the provider can't reach its server |
| Cursors or the collaborators bar don't appear | `Awareness` or `Cursor` is not set |
| Comments can't be added, or versions aren't listed | `Synced` hasn't resolved. Check that the provider connects and raises its sync event |

## See also

* [Comments](./comments)
* [Track changes](./track-changes)
* [Version history](./version-history)
