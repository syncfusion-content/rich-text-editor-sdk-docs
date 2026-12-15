---
layout: post
title: Character and Word Count in TypeScript Headless Editor | Syncfusion
description: Learn how to read character and word counts in the TypeScript Headless Editor and how to limit document length with the Counter extension.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Character and Word Count in TypeScript Headless Editor

The `counterExtension` reports the number of characters and words in a document. It can also set a character limit, a word limit, or both, and stops the document from growing past them. The extension has no user interface. You read the counts and show them in your own status bar.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, counterExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [counterExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Read the counts

The extension adds `characters()` and `words()` to `editor.storage.counter`. Each call measures the live document, so the result is current without any subscription. The counts are not saved in the document.

```ts
import type { CounterStorage } from '@syncfusion/ej2-headless-editor';

const counter = editor.storage.counter as CounterStorage;

console.log(counter.characters());
console.log(counter.words());
```

Both methods return `0` when the editor has no document.

### Update a status bar

Call the methods again after the document changes. The `documentChanged` event fires on each change.

```ts
const status = document.getElementById('status') as HTMLElement;

function renderCounts(): void {
    const counter = editor.storage.counter as CounterStorage;
    status.textContent = `${counter.words()} words, ${counter.characters()} characters`;
}

renderCounts();
editor.on('documentChanged', renderCounts);
```

### Measure a single node or change the mode

Both methods accept an optional `CountReadOptions` object:

| Property | Type | Description |
|----------|------|-------------|
| `mode` | `'textSize' \| 'nodeSize'` | Measurement for this call. Overrides the `mode` option. |
| `node` | `EditorNode` | Measures this node and its children instead of the whole document. |

```ts
const firstBlock = editor.getDocument().children[0];

counter.characters({ node: firstBlock });
counter.characters({ mode: 'nodeSize' });
```

## How the counts work

### Characters

The `characters()` result depends on the mode.

| Mode | What `characters()` returns |
|------|-----------------------------|
| `textSize` | The number of Unicode code points in the document's plain text, spaces included. |
| `nodeSize` | The node size of the document, which includes the structure around the text. |

In `textSize` mode:

* A newline between blocks counts as one character.
* A hard break counts as one newline character.
* An emoji or other character outside the Basic Multilingual Plane counts as one character, not two.

### Words

`words()` always counts words in the plain text. The `mode` option does not change it, so `nodeSize` mode affects character counts only. A word is a run of letters or numbers in any language. An apostrophe (`'` or `’`) or a hyphen between two word characters keeps the word together. For example, `don't` and `well-known` each count as one word.

## Configure the extension

Use `.configure()` to set options:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `mode` | `'textSize' \| 'nodeSize'` | `'textSize'` | Measurement used when a count is read without an explicit mode. Limits always use this mode. |
| `characters` | `CountUnitOptions` | Not set | Character limit. When omitted, characters are not limited. |
| `words` | `CountUnitOptions` | Not set | Word limit. When omitted, words are not limited. |

`CountUnitOptions` has these properties:

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `limit` | `number` | Not set | Maximum size for this unit. Leave it out, or use a negative number, to remove the limit. `0` is a real limit: no content can be added. |
| `autoTrim` | `boolean` | `true` | Trims content that is set by replacing the whole document back to the limit. See [Limits and trimming](#limits-and-trimming). |

```ts
import { HeadlessEditor, counterExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        counterExtension.configure({
            mode: 'textSize',
            words: { limit: 1000 },
            characters: { limit: 10000 }
        })
    ]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Limits and trimming

When you set a limit, the extension checks each transaction that changes the document.

* **Typing, paste, and other insertions** that would push the document past a limit are rejected. A change that does not increase the count is allowed, so the user can still delete text when the document is at its limit.
* **Replacing the whole document** in a single step is kept even if it exceeds the limit. After that, `autoTrim` decides what happens. When `autoTrim` is `true` for every configured limit, the extension cuts the document to the longest start that fits all limits and puts the cursor at the start. For a word limit, the cut falls on a word boundary. When `autoTrim` is `false` for any configured limit, the document is left unchanged so your application can handle the excess.

The extension does not publish an event when it rejects or trims content. Not documented: which `HeadlessEditor` call produces a whole-document replacement transaction.

## Related topics

* [Placeholder](./placeholder.md)
* [Undo and redo](./undo-redo.md)
