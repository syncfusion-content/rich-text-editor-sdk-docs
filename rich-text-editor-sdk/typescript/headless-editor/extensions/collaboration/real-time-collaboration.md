---
layout: post
title: Real-Time Collaboration in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Collaboration extension in the TypeScript Headless Editor, including Yjs setup, remote cursors, schema compatibility checks, and collaborative comments.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Real-Time Collaboration in TypeScript Headless Editor

The `collaborationExtension` synchronizes the editor document between several clients through [Yjs](https://yjs.dev). It binds the editor to a shared `Y.XmlFragment`, shows remote cursors and selections when you supply an awareness object, and routes `undo` and `redo` through the Yjs undo manager instead of the local history.

The editor does not bundle Yjs. You install `yjs`, create the document, and pass the `yjs` module to the extension, so the editor, your document, and your network provider all use one Yjs runtime. The extension does not provide a network provider. Use any Yjs provider, such as `y-websocket`.

## Register the extension

Create the Yjs document, fragment, and provider first. Then pass them to `collaborationExtension.configure()`.

```html
<div id="editor"></div>
```

```ts
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import { HeadlessEditor, collaborationExtension } from '@syncfusion/ej2-headless-editor';

const ydoc = new Y.Doc();
const fragment = ydoc.getXmlFragment('prosemirror');
const provider = new WebsocketProvider('wss://your-server.example.com', 'shared-room', ydoc);

const editor = HeadlessEditor.create({
    extensions: [
        collaborationExtension.configure({
            yjs: Y,
            fragment,
            awareness: provider.awareness as any,
            cursor: { user: { name: 'Alice', color: '#e11d48' } }
        })
    ]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

Add the collaboration extension beside your node and mark extensions, for example `basicExtension` or the set your application uses.

I> The `fragment` is the source of truth. If it already has content, that content becomes the editor document. The `document` setting passed to `HeadlessEditor.create()` is ignored while collaboration is active. To start a new shared document with content, fill the fragment first, or call `editor.setContent()` after the editor is created.

## Configure the extension

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `yjs` | `YjsNamespace` | None (required) | The Yjs module, for example `import * as Y from 'yjs'`. The editor uses this instance and never imports Yjs itself. |
| `fragment` | `YjsXmlFragment` | None (required) | The `Y.XmlFragment` that holds the shared document. It must be created from the same `yjs` instance. |
| `awareness` | `CollaborationAwareness` | Not set | Enables remote cursors and selections. Typically an `Awareness` from `y-protocols/awareness`, or the `awareness` of your provider. |
| `cursor` | `CollaborationCursorOptions` | Not set | Local user identity and cursor options. Used only when `awareness` is set. |
| `synced` | `Promise<void>` | Not set | Resolves when your provider has synchronized the document. Version history and collaborative comments wait for it before they write. Omit it when the document is already synchronized. |
| `comments` | `boolean` | `false` | Stores comment threads in the shared document. See [Comments](./comments.md). |
| `schemaGuard` | `boolean` | Enabled | Set to `false` to turn off the schema compatibility check. |
| `onSchemaIncompatible` | `(mismatch) => void` | Not set | Called when the editor schema cannot represent the shared document. |

`configure()` throws an `Error` when `fragment` is missing or was not created from the `yjs` instance you passed. The message names the likely cause: a second copy of the `yjs` package.

### Cursor options

| Option | Type | Description |
|--------|------|-------------|
| `user` | `CollaborationUser` | Identity sent to peers. Fields: `id`, `name`, `color` (`#RRGGBB`), and any extra fields you add. Without `name`, y-prosemirror generates `User: {clientId}`. Without `color`, it uses `#ffa500`. |
| `render` | `(user) => HTMLElement` | Declared as a custom renderer for the remote caret. See the note below. |
| `selectionRender` | `(user) => Record<string, string>` | Declared as a custom renderer for the remote selection. See the note below. |

W> `render` and `selectionRender` are declared on `CollaborationCursorOptions`, but the extension passes only the default cursor and selection builders to the cursor plugin. It does not read these two functions, so do not rely on them.

When `awareness` and `cursor.user` are both set, the extension publishes `cursor.user` as the `user` field of the local awareness state when the editor becomes ready.

## Schema compatibility check

Each client records the node and mark types it uses in a shared map named `sf-editor-schema` inside the `Y.Doc`. When the editor becomes ready, it compares its own schema with that record. If the shared document uses a type this editor does not have, or defines a type differently, the editor:

* does not bind to the shared document, so it never writes to it,
* does not publish its presence,
* becomes read-only, and
* calls `onSchemaIncompatible`, or writes a `console.warn` message when no callback is set.

The same check runs later if another client adds an incompatible type. The editor then unbinds, clears its awareness `user` field, and becomes read-only.

The mismatch object has four arrays of type names:

| Field | Meaning |
|-------|---------|
| `missingNodes` | Node types the document uses and this editor does not have. |
| `missingMarks` | Mark types the document uses and this editor does not have. |
| `changedNodes` | Node types this editor has, defined differently from the document. |
| `changedMarks` | Mark types this editor has, defined differently from the document. |

```ts
collaborationExtension.configure({
    yjs: Y,
    fragment,
    awareness: provider.awareness as any,
    onSchemaIncompatible: (mismatch) => {
        console.log('Missing nodes:', mismatch.missingNodes);
        console.log('Missing marks:', mismatch.missingMarks);
    }
});
```

To avoid a mismatch, register the same extensions with the same options on every client.

## Wait for the provider to sync

Pass a `synced` promise so features that write to the shared document wait until your provider has loaded it.

```ts
const synced = new Promise<void>((resolve) => {
    provider.once('sync', () => resolve());
});

collaborationExtension.configure({ yjs: Y, fragment, awareness: provider.awareness as any, synced });
```

## Use with other extensions

* **Undo and redo**: `editor.commands.undo()` and `editor.commands.redo()` use the Yjs undo manager when this extension is active. See [Undo and Redo](../editing/undo-redo.md).
* **Comments**: set `comments: true` and register `commentsExtension`. See [Comments](./comments.md).
* **Version history**: when `versionHistoryExtension` is registered, collaboration supplies it with a shared version list. See [Version History](./version-history.md).
* **Track changes**: tracked changes are stored in the document, so they synchronize with the content. See [Track Changes](./track-changes.md).

## Storage

Not documented. The extension defines no `editor.storage` entry.

## Commands

Not documented. The extension registers no commands. It changes how `undo` and `redo` behave.

## Keyboard shortcuts

Not documented. The extension defines no keyboard shortcuts.

## Events

Not documented. The extension publishes no editor events. Use `onSchemaIncompatible` for schema problems and the awareness object for presence changes.
