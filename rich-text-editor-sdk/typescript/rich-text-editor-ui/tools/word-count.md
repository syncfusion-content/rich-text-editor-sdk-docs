---
layout: post
title: Word and Character Count in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to show live word and character counts, set limits and read counts from code in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Word and Character Count in TypeScript Modern Rich Text Editor

The counter shows a live word and character count at the bottom right of the editor. Load `counterExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Show the word and character count

```typescript
import { RichTextEditorUI, basicExtension, counterExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, counterExtension]
});
editor.appendTo('#editor');
```

## Configure the counter

`counterSettings` has a `characters` and a `words` setting. Each takes:

| Field | Default | Description |
| --- | --- | --- |
| `enable` | `true` | Shows the count |
| `limit` | `-1` (no limit) | Largest number allowed |
| `autoTrim` | `true` | Trims content that goes over the limit |

Show only the character count:

```typescript
import { RichTextEditorUI, basicExtension, counterExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, counterExtension],
    counterSettings: { words: { enable: false } }
});
editor.appendTo('#editor');
```

## Set a character or word limit

```typescript
import { RichTextEditorUI, basicExtension, counterExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, counterExtension],
    counterSettings: {
        characters: { limit: 500, autoTrim: true },
        words: { limit: 100 }
    }
});
editor.appendTo('#editor');
```

When both counts are turned off, the counter is hidden, but you can still read the counts from code.

## Get the character and word count programmatically

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
const characters: number = editor.ui.counter.getCharacterCount();
const words: number = editor.ui.counter.getWordCount();
```

`editor.ui.counter` is `undefined` when `counterExtension` is not loaded.

## See also

* [Editor value](../editor-value)
