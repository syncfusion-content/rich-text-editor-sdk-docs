---
layout: post
title: Find and Replace in TypeScript Headless Editor | Syncfusion
description: Learn how to search, navigate, and replace text in the TypeScript Headless Editor using the Find and Replace extension, including search options, commands, storage, and events.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Find and Replace in TypeScript Headless Editor

The `findReplaceExtension` adds text search to the editor. It finds every match in the document, highlights the matches, moves between them, and replaces the active match or all matches. The extension has no user interface. You build the search panel and call its commands.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, findReplaceExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [findReplaceExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Configure the extension

The extension defines two options.

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `matchClass` | `string` | `'e-find-match'` | Intended class name for matches. |
| `activeClass` | `string` | `'e-find-active-match'` | Intended class name for the active match. |

The source declares these options and their defaults, but no code in the extension reads them. Changing them has no documented effect. Not documented: how matches are styled through these options.

For highlighting, see [Style the matches](#style-the-matches).

## Search options

Four options change how a search matches text. Each is a boolean and is `false` by default.

| Option | Description |
|--------|-------------|
| `matchCase` | Match upper and lower case exactly. When `false`, the search ignores case. |
| `regex` | Treat the search term as a regular expression. When `false`, the term is matched as plain text and special characters are escaped. |
| `wholeWord` | Match whole words only. |
| `searchInSelection` | Search only inside the current selection. When the selection is empty, the search covers the whole document. |

If `regex` is `true` and the term is not a valid regular expression, the search is invalid. The result has `valid: false` and an `error` message, and it has no matches.

## Commands

The extension registers these commands.

### Search

| Command | Description |
|---------|-------------|
| `setSearchTerm(payload)` | Starts or updates a search. `payload` is a string, or an object with `term`, `matchCase`, `regex`, `wholeWord`, `searchInSelection`, and `replaceTerm`. Omitted options keep their current value. |
| `find(payload)` | Same as `setSearchTerm`. |
| `findNext()` | Moves to the next match. Available only after a search has started. |
| `findPrevious()` | Moves to the previous match. Available only after a search has started. |
| `clearSearch()` | Clears the search, the highlights, and the stored results. |

An empty term clears the search, the same as `clearSearch()`.

```ts
// Search with a plain string
editor.commands.setSearchTerm('editor');

// Search with options
editor.commands.setSearchTerm({
    term: 'Editor',
    matchCase: true,
    wholeWord: true
});

editor.commands.findNext();
editor.commands.findPrevious();
editor.commands.clearSearch();
```

### Replace

| Command | Description |
|---------|-------------|
| `setReplaceTerm(text)` | Stores the replacement text in `editor.storage.findReplace.replaceTerm`. |
| `replace(payload)` | Replaces the active match. `payload` is a string or `{ text }`. When you omit it, the stored replace term is used. |
| `replaceAll(payload)` | Replaces every match. `payload` works as it does for `replace`. |

`replace` and `replaceAll` are not available when the editor is read-only, or when no search has started. Matches on inline atoms, such as a mention, are found and highlighted but are never replaced.

```ts
editor.commands.setSearchTerm('colour');

// Replace the active match
editor.commands.replace('color');

// Replace all matches
editor.commands.replaceAll('color');
```

### Change an option

These commands change one search option and, if a search term exists, run the search again.

| Command | Payload | Description |
|---------|---------|-------------|
| `setMatchCase(value)` | `boolean` | Turns `matchCase` on or off. |
| `setUseRegex(value)` | `boolean` | Turns `regex` on or off. |
| `setWholeWord(value)` | `boolean` | Turns `wholeWord` on or off. |
| `setSearchInSelection(value)` | `boolean` | Turns `searchInSelection` on or off. |

```ts
editor.commands.setMatchCase(true);
editor.commands.setUseRegex(true);
```

## Read the search state

The extension stores its state in `editor.storage.findReplace`.

| Property | Type | Description |
|----------|------|-------------|
| `searchTerm` | `string` | Current search term. |
| `replaceTerm` | `string` | Current replacement text. |
| `matchCase` | `boolean` | Current `matchCase` setting. |
| `useRegex` | `boolean` | Current `regex` setting. |
| `wholeWord` | `boolean` | Current `wholeWord` setting. |
| `searchInSelection` | `boolean` | Current `searchInSelection` setting. |
| `results` | `MatchInfo[]` | Matches of the current search. |
| `currentIndex` | `number \| null` | Index of the active match, or `null` when there is none. |
| `valid` | `boolean` | `false` when the search term is an invalid regular expression. |
| `error` | `string \| undefined` | Error message when `valid` is `false`. |

Each `MatchInfo` has `id`, `from`, `to`, `text`, and an optional `blockId`.

```ts
import type { FindReplaceStorage } from '@syncfusion/ej2-headless-editor';

const storage = editor.storage.findReplace as FindReplaceStorage;
console.log(`${storage.results.length} matches, active: ${storage.currentIndex}`);
```

## Events

Subscribe with `editor.on()`. The event names are also exported as constants.

| Event | Constant | Payload | Fires when |
|-------|----------|---------|------------|
| `findStart` | `FIND_START` | `{ searchText, options }` | A search is about to run. |
| `findUpdate` | `FIND_UPDATE` | `{ searchText, totalMatches, activeMatchIndex, activeMatch, valid, error? }` | Results change, including after navigation and replacement. |
| `activeMatchChange` | `ACTIVE_MATCH_CHANGE` | `{ previousIndex, currentIndex, activeMatch, totalMatches }` | The active match changes. |
| `replace` | `REPLACE` | `{ replacementText, replacedCount, replaceAll }` | A replace or replace-all changes the document. |
| `findClear` | `FIND_CLEAR` | `{ searchText }` | The search is cleared. |

```ts
import { FIND_UPDATE } from '@syncfusion/ej2-headless-editor';
import type { FindUpdateEventArgs } from '@syncfusion/ej2-headless-editor';

editor.on<FindUpdateEventArgs>(FIND_UPDATE, (payload) => {
    const position = payload.activeMatchIndex + 1;
    console.log(`${position} of ${payload.totalMatches}`);
});
```

## Build a search panel

The extension provides the search engine. Your application provides the panel. A typical panel calls the commands from its controls and updates a match counter from `findUpdate`:

```ts
const findInput = document.getElementById('find') as HTMLInputElement;
const replaceInput = document.getElementById('replace') as HTMLInputElement;

document.getElementById('find-button')?.addEventListener('click', () => {
    editor.commands.setSearchTerm({ term: findInput.value });
});
document.getElementById('next-button')?.addEventListener('click', () => {
    editor.commands.findNext();
});
document.getElementById('previous-button')?.addEventListener('click', () => {
    editor.commands.findPrevious();
});
document.getElementById('replace-button')?.addEventListener('click', () => {
    editor.commands.replace(replaceInput.value);
});
document.getElementById('replace-all-button')?.addEventListener('click', () => {
    editor.commands.replaceAll(replaceInput.value);
});
document.getElementById('close-button')?.addEventListener('click', () => {
    editor.commands.clearSearch();
});
```

## Keyboard shortcuts

The extension does not register keyboard shortcuts. The demo application wires them in its own code:

| Action | Windows | Mac |
|--------|---------|-----|
| Open the find panel | <kbd>Ctrl</kbd> + <kbd>F</kbd> | <kbd>⌘</kbd> + <kbd>F</kbd> |
| Open the replace panel | <kbd>Ctrl</kbd> + <kbd>H</kbd> | <kbd>⌘</kbd> + <kbd>H</kbd> |
| Close the panel | <kbd>Esc</kbd> | <kbd>Esc</kbd> |
| Next or previous match in the panel's fields | <kbd>Enter</kbd> or <kbd>Shift</kbd> + <kbd>Enter</kbd> | <kbd>Enter</kbd> or <kbd>Shift</kbd> + <kbd>Enter</kbd> |

To add shortcuts to your own application, see [Custom keyboard shortcuts](../custom-extensions/custom-keyboard-shortcuts.md).

## Style the matches

The extension's own code adds the class `ProseMirror-search-match` to matches on inline atoms, and `ProseMirror-active-search-match` to the active one. The demo application styles the same two classes to highlight matches, so define them in your CSS. How text matches are decorated comes from the underlying search library and is not documented here.

```css
.ProseMirror .ProseMirror-search-match {
    background-color: #fff3a3;
}

.ProseMirror .ProseMirror-active-search-match {
    background-color: #ffb347;
}
```

## Related topics

* [Undo and redo](./undo-redo.md)
* [Custom keyboard shortcuts](../custom-extensions/custom-keyboard-shortcuts.md)
