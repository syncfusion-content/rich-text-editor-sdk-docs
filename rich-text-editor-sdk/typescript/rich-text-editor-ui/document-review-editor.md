---
layout: post
title: Build a Document Review Editor with TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to combine real-time collaboration, comments, track changes, version history and Word export in one TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Build a Document Review Editor with TypeScript Modern Rich Text Editor

This tutorial builds a page where an author and a reviewer work on the same document. The reviewer's edits are recorded as suggestions. The author accepts or discards them, saves a version and exports the result to Word.

Both editors run on one page, so you don't need a collaboration server to try it.

## Prerequisites

* A TypeScript project that uses Vite. Create one with `npm create vite@latest my-app -- --template vanilla-ts`.
* The editor, a theme, Yjs and its awareness protocol:

```bash
npm install @syncfusion/ej2-richtexteditor-ui @syncfusion/ej2-tailwind3-theme yjs y-protocols
```

## Add the page and styles

Add one host element for each user in `index.html`, and remove the elements that the template added.

```html
<h1>Document review</h1>
<h2>Author</h2>
<div id="author"></div>
<h2>Reviewer</h2>
<div id="reviewer"></div>
<script type="module" src="/src/main.ts"></script>
```

Replace the content of `src/style.css` with the theme.

```css
@import '@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css';
```

## Connect the two documents

Each user has a Yjs document. Create `src/shared-document.ts` to copy updates from one document to the other in memory.

```typescript
import * as Y from 'yjs';
import { Awareness, applyAwarenessUpdate, encodeAwarenessUpdate } from 'y-protocols/awareness';

export interface Peer { doc: Y.Doc; awareness: Awareness; }

/**
 * Connects two Yjs documents in memory, the way a server connects two browsers.
 * In production, give each user one document and a provider such as `y-websocket`.
 */
export function createConnectedPeers(): [Peer, Peer] {
  const create = (): Peer => { const doc = new Y.Doc(); return { doc, awareness: new Awareness(doc) }; };
  const peers: [Peer, Peer] = [create(), create()];
  const link = (from: Peer, to: Peer): void => {
    from.doc.on('update', (update: Uint8Array, origin: unknown) => {
      if (origin !== 'remote') { Y.applyUpdate(to.doc, update, 'remote'); }
    });
    from.awareness.on('update', (change: { added: number[]; updated: number[]; removed: number[] }, origin: unknown) => {
      if (origin === 'remote') { return; }
      const clients = [...change.added, ...change.updated, ...change.removed];
      applyAwarenessUpdate(to.awareness, encodeAwarenessUpdate(from.awareness, clients), 'remote');
    });
  };
  link(peers[0], peers[1]);
  link(peers[1], peers[0]);
  return peers;
}
```

## Create the editors

Comments, track changes, version history and collaboration are not part of `standardExtension`, so list them in `extensions`. Replace the content of `src/main.ts`:

```typescript
import * as Y from 'yjs';
import {
    RichTextEditorUI, standardExtension, collaborationExtension, commentsExtension, trackChangesExtension,
    versionHistoryExtension, IndexedDbVersionHistoryStorage
} from '@syncfusion/ej2-richtexteditor-ui';
import type { ToolbarItem } from '@syncfusion/ej2-richtexteditor-ui';
import { createConnectedPeers } from './shared-document';
import type { Peer } from './shared-document';
import './style.css';

type User = { id: string; name: string; color: string };

// Both editors run in one browser, so they can share one IndexedDB store.
class SharedBrowserStorage extends IndexedDbVersionHistoryStorage {
    public sharing: 'shared' | 'local' = 'shared';
}

function createEditor(selector: string, user: User, peer: Peer, items: ToolbarItem[]): RichTextEditorUI {
    const editor: RichTextEditorUI = new RichTextEditorUI({
        height: 500,
        extensions: [
            standardExtension, collaborationExtension, commentsExtension, trackChangesExtension, versionHistoryExtension
        ],
        toolbarSettings: { items },
        collaborationSettings: {
            yjs: Y,
            fragment: peer.doc.getXmlFragment('prosemirror'),
            awareness: peer.awareness,
            cursor: { user },
            synced: Promise.resolve(),
            comments: true
        },
        commentSettings: { user, documentId: 'proposal' },
        trackChangesSettings: { user },
        versionHistorySettings: { storage: new SharedBrowserStorage('review-tutorial'), documentId: 'proposal', user },
        importExportSettings: {
            exportWord: { serviceUrl: 'https://services.syncfusion.com/js/production/api/RichTextEditor/ExportToDocx', fileName: 'proposal.docx' }
        }
    });
    editor.appendTo(selector);
    return editor;
}

const [authorPeer, reviewerPeer] = createConnectedPeers();
const author: RichTextEditorUI = createEditor('#author', { id: 'alex', name: 'Alex', color: '#1d4ed8' }, authorPeer, [
    'Undo', 'Redo', '|', 'Bold', 'Italic', '|', 'AddComment', 'ViewComments', 'TrackChanges', 'VersionHistory', '|', 'Export'
]);
const reviewer: RichTextEditorUI = createEditor('#reviewer', { id: 'priya', name: 'Priya', color: '#b91c1c' }, reviewerPeer, [
    'Undo', 'Redo', '|', 'AddComment', 'ViewComments', 'TrackChanges'
]);

// Load the document in one editor only. The other editor receives it through Yjs.
author.valueFormat = 'html';
author.value = '<h2>Project proposal</h2><p>We will replace the helpdesk editor in ten weeks.</p>';
author.dataBind();

// Record the reviewer's edits as suggestions.
reviewer.ui.trackChanges?.enableTrackChanges();
```

## Try the review

1. Run `npm run dev` and open the page.
2. Type in the reviewer's editor. The author sees each change as a suggestion.
3. In the author's toolbar, open **Track Changes** and select **Accept all changes**. The text becomes part of the document in both editors.
4. Select the arrow next to **Version History**, and then **Save current revision**.
5. Select **Export**, and then **Export Word**, to download the document.

## Prepare for production

| In this tutorial | In your application |
| --- | --- |
| Two documents linked in memory | One document for each user, connected with a Yjs provider. See [Real-time collaboration](./collaboration/real-time-collaboration) |
| Versions saved in the browser | Versions saved on your server, so that every device sees them. See [Version history](./collaboration/version-history) |
| Syncfusion's demo service for Word export | Your own service, because the document is sent to it. See [Import and export](./import-and-export) |
| Fixed user names | The signed-in user of your application |

## See also

* [Comments](./collaboration/comments)
* [Track changes](./collaboration/track-changes)
* [AI Assist](./ai-assist)
* [Bundle size and performance](./performance)
