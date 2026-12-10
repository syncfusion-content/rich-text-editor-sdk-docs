---
layout: post
title: Callout Blocks in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to insert info, success, warning, error and note callout blocks in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Callout Blocks in TypeScript Modern Rich Text Editor

A callout is a highlighted block that draws attention to a tip, warning or note. Load `calloutExtension`, which is also part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

## Insert a callout block

Add the `Callout` item to show a dropdown of all callout types, or add the type items directly.

```typescript
import { RichTextEditorUI, basicExtension, calloutExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, calloutExtension],
    toolbarSettings: { items: ['Formats', '|', 'Callout'] }
});
editor.appendTo('#editor');
```

## Callout types

| Type | Toolbar item | Slash command item |
| --- | --- | --- |
| Info | `CalloutInfo` | `Info` |
| Success | `CalloutSuccess` | `Success` |
| Warning | `CalloutWarning` | `Warning` |
| Error | `CalloutError` | `Error` |
| Note | `CalloutNote` | `Note` |

```typescript
import { RichTextEditorUI, basicExtension, calloutExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, calloutExtension],
    toolbarSettings: { items: ['CalloutInfo', 'CalloutWarning', 'CalloutNote'] }
});
editor.appendTo('#editor');
```

## Insert a callout programmatically

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().callout().callout('warning').apply();
```

The variant is one of `'info'`, `'success'`, `'warning'`, `'error'` or `'note'`.

## See also

* [Blockquote](./blockquote)
* [Slash commands](../slash-command)
