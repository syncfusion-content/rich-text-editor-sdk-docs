---
layout: post
title: Undo and Redo in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how undo and redo work in the TypeScript Modern Rich Text Editor and how to set the history limit and the grouping interval of changes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Undo and Redo in TypeScript Modern Rich Text Editor

Undo and redo are part of every Modern Rich Text Editor; you don't need to load an extension for them. Add the `Undo` and `Redo` items to the toolbar, or use the keyboard shortcuts.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./basic-setup#prerequisites).

## Undo and redo changes

| Action | Toolbar item | Windows and Linux | macOS |
| --- | --- | --- | --- |
| Undo | `Undo` | Ctrl + Z | Cmd + Z |
| Redo | `Redo` | Ctrl + Shift + Z | Cmd + Shift + Z |

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: { items: ['Undo', 'Redo', '|', 'Bold', 'Italic'] }
});
editor.appendTo('#editor');
```

To undo or redo from code, use the command API:

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().undo().apply();
editor.commands().redo().apply();
```

## Set the undo history limit

`undoRedoSteps` sets how many undo steps the editor keeps. The default is `30`.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    undoRedoSteps: 50
});
editor.appendTo('#editor');
```

## Group quick changes into one undo step

`undoRedoTimer` sets the time, in milliseconds, within which adjacent changes of the same kind are grouped into one undo step. The default is `300`. A larger value groups more typing into each step.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    undoRedoTimer: 500
});
editor.appendTo('#editor');
```

## Change the undo and redo shortcuts

Use `keyBindings` to replace the default shortcuts.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    keyBindings: { redo: 'ctrl+y' }
});
editor.appendTo('#editor');
```

## See also

* [Keyboard shortcuts](../keyboard-shortcuts)
* [Methods](../methods)
