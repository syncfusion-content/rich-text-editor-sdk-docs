---
layout: post
title: Comments in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Comments extension in the TypeScript Headless Editor, including threads, replies, persistence providers, events, and collaborative comments.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Comments in TypeScript Headless Editor

The `commentsExtension` lets users attach comment threads to a range of text or to a block such as an image. It registers the `commentThread` mark, a `commentThreads` block attribute, commands to create and manage threads, and an `editor.storage.comments` object that returns the current threads. The extension has no built-in user interface. You build the comments panel with the commands, storage queries, and events described here.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, commentsExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [commentsExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

Without a `provider`, threads live in memory for the session and are not saved.

## Configure the extension

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `documentId` | `string` | `'default'` | Logical document id used by the persistence provider. |
| `user` | `CommentUser` | `{ id: 'anonymous', name: 'Anonymous' }` | Identity of the local user. `CommentUser` has `id`, `name`, and optional `avatarUrl` and `color`. |
| `provider` | `CommentProvider` | Not set | Persistence provider. See [Persist comments](#persist-comments). |
| `shortcut` | `string` | `''` | Key combination that fires `commentShortcutPressed`. An empty string disables the shortcut. |
| `orphanPolicy` | `'keep' \| 'resolve' \| 'delete'` | `'delete'` | What happens to a thread when an edit removes its anchor. |
| `canPerform` | `(action, actor) => boolean` | Not set | Permission hook. Return `false` to refuse `'create'`, `'edit'`, `'delete'`, `'resolve'`, or `'reopen'`. |
| `onThreadsChanged` | `(payload) => void` | Not set | Called when any comment state changes. |
| `onSyncStateChanged` | `(payload) => void` | Not set | Called when the provider load state changes. |
| `onShortcutPressed` | `(payload) => void` | Not set | Called when the configured shortcut is pressed. |
| `onBeforeThreadDelete` | `(payload, event) => void` | Not set | Called before a thread is deleted. Set `event.cancel = true` to stop the deletion. |

A read-only editor does not block comment commands. Map your own permission model to `canPerform`.

```ts
import { HeadlessEditor, commentsExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        commentsExtension.configure({
            documentId: 'project-plan',
            user: { id: 'user-1', name: 'Alice' },
            shortcut: 'Mod-Alt-m',
            orphanPolicy: 'keep',
            canPerform: (action, actor) => actor.id !== 'guest' || action !== 'delete',
            onThreadsChanged: (payload) => {
                console.log(payload.action, payload.threads.length);
            }
        })
    ]
});
```

### Orphan policy

An anchor becomes an orphan when an edit deletes the commented text. The policy decides what happens to the thread:

| Value | Behavior |
|-------|----------|
| `'keep'` | Keeps the thread data. Its anchor state becomes `orphaned`. |
| `'resolve'` | Runs `resolveThread` for the thread. |
| `'delete'` | Runs `deleteThread` for the thread, with the reason `'orphanPolicy'`. |

Both destructive policies run the normal commands, so `canPerform` and `beforeCommentThreadDelete` still apply.

## Commands

| Command | Payload | Description |
|---------|---------|-------------|
| `createThread(payload)` | `{ content }` | Creates a thread on the current selection. The selection must not be empty. Added to the undo history. |
| `createComment(payload)` | `{ threadId, content }` | Adds a reply to an existing thread. |
| `updateComment(payload)` | `{ threadId, messageId, content }` | Edits a message. |
| `removeComment(payload)` | `{ threadId, messageId }` | Removes a message. |
| `resolveThread(payload)` | `{ id }` | Marks an open thread as resolved. |
| `reopenThread(payload)` | `{ id }` | Marks a resolved thread as open. |
| `deleteThread(payload)` | `{ id }` | Removes the anchor and deletes the thread. Fires `beforeCommentThreadDelete` first. Only the user who created the thread can delete it. |
| `selectThread(payload)` | `{ id, setSelection? }` | Sets the active thread. With `setSelection: true`, moves the editor selection to the first anchor segment. |
| `unselectThread()` | None | Clears the active thread. |

`content` is an object with a `format` of `'text'` or `'html'` and a `value` string.

```ts
import type { CommentsStorage } from '@syncfusion/ej2-headless-editor';

editor.commands.createThread({ content: { format: 'text', value: 'Please check this figure.' } });

const comments = editor.storage['comments'] as CommentsStorage;
const threadId = comments.getThreads()[0].thread.id;

editor.commands.createComment({ threadId, content: { format: 'text', value: 'Checked.' } });
editor.commands.resolveThread({ id: threadId });
```

Each command returns `false` when its guard fails, for example when the thread does not exist or is already resolved, or when `canPerform` refuses the action.

## Read comment state

`editor.storage.comments` has these query methods:

| Method | Returns | Description |
|--------|---------|-------------|
| `getThreads()` | `StoredThread[]` | Every visible thread, resolved and open, newest first. Each item has `thread` (messages, status, author, dates) and `anchor`. |
| `getActiveThreadId()` | `string \| null` | Id of the selected thread. |
| `getCurrentUser()` | `CommentUser \| undefined` | The user passed in the options. |

`anchor.state` is one of `'attached'`, `'orphaned'`, `'undone'`, `'dangling'`, or `'pending'`. `'pending'` means the anchor is in the document but the thread data has not finished loading from the provider.

## Persist comments

A provider stores threads outside the editor. The package includes three:

| Provider | Use |
|----------|-----|
| `IndexedDbCommentProvider` | Saves threads in the browser. The constructor takes an optional database name. The default is `'ej2-headless-comments'`. |
| `RemoteCommentProvider` | Sends thread operations to a REST endpoint. Options: `baseUrl` (required) and `headers` (an object, or a function called for each request). |
| `OfflineQueueProvider` | Wraps a provider and replays changes in order when the connection returns. Options: `remote` (required) and `onSync`. |

```ts
import { HeadlessEditor, commentsExtension, IndexedDbCommentProvider } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        commentsExtension.configure({
            documentId: 'project-plan',
            user: { id: 'user-1', name: 'Alice' },
            provider: new IndexedDbCommentProvider('my-app-comments')
        })
    ]
});
```

To write your own provider, implement the `CommentProvider` interface. It requires `id`, `loadThreads`, `createThread`, `updateThread`, `deleteThread`, `purgeThread`, and `subscribe`.

## Collaborative comments

With [real-time collaboration](./real-time-collaboration.md), comments can live in the shared `Y.Doc`, so every collaborator sees threads, replies, and status changes. Set `comments: true` on `collaborationExtension` and register `commentsExtension`.

```ts
import * as Y from 'yjs';
import { HeadlessEditor, collaborationExtension, commentsExtension } from '@syncfusion/ej2-headless-editor';

const ydoc = new Y.Doc();

const editor = HeadlessEditor.create({
    extensions: [
        commentsExtension.configure({ user: { id: 'user-1', name: 'Alice' } }),
        collaborationExtension.configure({
            yjs: Y,
            fragment: ydoc.getXmlFragment('prosemirror'),
            comments: true
        })
    ]
});
```

Rules for this mode:

* A `provider` set in `commentsExtension` always wins over `comments: true`. The editor then logs a warning.
* If `commentsExtension` is not registered, the editor logs a warning and collaborative comments stay off.
* Comment commands refuse to run until the collaboration provider is ready. When you pass `synced` to `collaborationExtension`, that is after it resolves.
* Creating comments needs cryptographic random numbers in the browser (`crypto`).

## Events

Use the option callbacks, or subscribe with `editor.on()` and the exported constants.

| Event name | Constant | Option callback | Payload |
|------------|----------|-----------------|---------|
| `commentThreadsChanged` | `COMMENT_THREADS_CHANGED` | `onThreadsChanged` | `threads`, `activeThreadId`, `action`, `threadId?`, `messageId?`, `changes` |
| `commentSyncStateChanged` | `COMMENT_SYNC_STATE_CHANGED` | `onSyncStateChanged` | `status`, `previousState`, `currentState`, `reason`, `threadId?`, `error?` |
| `commentShortcutPressed` | `COMMENT_SHORTCUT_PRESSED` | `onShortcutPressed` | `source` (`'shortcut'`), `shortcut`, `selection` (`from`, `to`, `empty`), `activeThreadId` |
| `beforeCommentThreadDelete` | `BEFORE_COMMENT_THREAD_DELETE` | `onBeforeThreadDelete` | `threadId`, `thread?`, `deleteReason` (`'user'` or `'orphanPolicy'`) |

`commentThreadsChanged` fires at most once for each committed change. The `action` is one of `threadCreated`, `threadUpdated`, `threadDeleted`, `threadRestored`, `threadResolved`, `threadReopened`, `threadSelected`, `threadsLoaded`, `replyCreated`, `replyUpdated`, or `replyDeleted`. When one commit carries several changes, `action` describes the first and `changes` lists all of them. Read the current threads from `editor.storage.comments` instead of relying on the payload alone.

The `status` in `commentSyncStateChanged` is `'idle'`, `'loading'`, `'ready'`, or `'error'`. The `reason` is `'load'`, `'loadFailed'`, `'providerError'`, or `'providerRecovered'`.

Cancel a deletion, for example after a confirmation:

```ts
commentsExtension.configure({
    onBeforeThreadDelete: (payload, event) => {
        if (!window.confirm('Delete this thread?')) {
            event.cancel = true;
        }
    }
});
```

## Keyboard shortcuts

The extension has no default shortcut. When you set the `shortcut` option, pressing it publishes `commentShortcutPressed` and does not create a thread. Your application opens its own composer and then calls `createThread`.

| Action | Option | Example value |
|--------|--------|---------------|
| Fire `commentShortcutPressed` | `shortcut` | `'Mod-Alt-m'` |

## Build a comments panel

The demo panel uses only the public API. A minimal flow:

```ts
import { HeadlessEditor, commentsExtension } from '@syncfusion/ej2-headless-editor';
import type { CommentsStorage } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        commentsExtension.configure({
            user: { id: 'user-1', name: 'Alice' },
            shortcut: 'Mod-Alt-m',
            onShortcutPressed: () => openComposer(),
            onThreadsChanged: () => renderPanel((editor.storage['comments'] as CommentsStorage).getThreads())
        })
    ]
});

function submitComposer(text: string): void {
    editor.commands.createThread({ content: { format: 'text', value: text } });
}
```

`openComposer` and `renderPanel` are your own functions.
