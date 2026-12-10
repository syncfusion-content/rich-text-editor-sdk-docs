---
layout: post
title: Toolbar Types in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn about the Auto, Expanded, MultiRow and Scrollable toolbar types in the TypeScript Modern Rich Text Editor and how each handles overflow items.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Toolbar Types in TypeScript Modern Rich Text Editor

The `toolbarSettings.type` property sets how the toolbar shows items that don't fit in one row.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Type | Behavior |
| --- | --- |
| `Auto` (default) | Uses `Scrollable` on touch devices and `Expanded` on desktop |
| `Expanded` | Moves overflow items into a panel that opens below the toolbar |
| `MultiRow` | Wraps the items onto as many rows as needed |
| `Scrollable` | Keeps one row and lets the user scroll it horizontally |

## Auto toolbar

```typescript
import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    toolbarSettings: { type: 'Auto' }
});
editor.appendTo('#editor');
```

## Expanded toolbar

```typescript
import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    toolbarSettings: { type: 'Expanded' }
});
editor.appendTo('#editor');
```

## Multi-row toolbar

```typescript
import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    toolbarSettings: { type: 'MultiRow' }
});
editor.appendTo('#editor');
```

## Scrollable toolbar

```typescript
import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    toolbarSettings: { type: 'Scrollable' }
});
editor.appendTo('#editor');
```

You can change `type` at runtime; the toolbar re-renders with the new layout.

## See also

* [Toolbar](./toolbar)
