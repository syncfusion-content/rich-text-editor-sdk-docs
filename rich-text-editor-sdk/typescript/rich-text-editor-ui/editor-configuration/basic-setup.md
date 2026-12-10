---
layout: post
title: Basic Setup in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to set the size of the TypeScript Modern Rich Text Editor, enable or disable it, make it read-only and add CSS classes and HTML attributes.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Basic Setup in TypeScript Modern Rich Text Editor

This page covers the setup the samples in this guide rely on, and the properties that control the editor's size, state and host element.

## Prerequisites

Every sample in this guide assumes the following setup.

1. Install the editor package. It installs the other Syncfusion packages the editor uses.

    ```bash
    npm install @syncfusion/ej2-richtexteditor-ui
    ```

2. Install a theme and import the editor stylesheet. See [Apply a built-in theme](../appearance#apply-a-built-in-theme).

3. Add a host element to the page. The samples render the editor into it with `editor.appendTo('#editor')`.

    ```html
    <div id="editor"></div>
    ```

## Set the editor width and height

Use `width` and `height` to size the editor. Both accept pixels, percentages or any CSS unit. A number is treated as pixels. By default the editor fills the width of its container (`'100%'`) and grows with its content (`height: 'auto'`).

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    width: '800px',
    height: 400
});
editor.appendTo('#editor');
```

## Enable or disable the editor

Set `enabled` to `false` to disable the editor. A disabled editor ignores input, and all toolbar items are disabled.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    enabled: false
});
editor.appendTo('#editor');
```

## Make the editor read-only

Set `readOnly` to `true` to let users read and select content without changing it. Toolbar items that change content are disabled.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    readOnly: true,
    valueFormat: 'html',
    value: '<p>This content cannot be edited.</p>'
});
editor.appendTo('#editor');
```

Some tools still work in read-only mode because they do not change content: for example, the source code view opens in read-only mode, and find and replace can search but not replace.

## Add custom CSS classes

Use `cssClass` to add one or more space-separated CSS classes to the editor's root element, and style the editor through them.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    cssClass: 'e-custom-editor e-compact'
});
editor.appendTo('#editor');
```

```css
.e-custom-editor {
    border: 2px solid #4f46e5;
}
```

## Add HTML attributes to the editor

Use `htmlAttributes` to set attributes on the editor's root element, such as `title`, `aria-label` or `name`.

```typescript
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    htmlAttributes: { title: 'Article editor', name: 'article' }
});
editor.appendTo('#editor');
```

## See also

* [Editor value](../editor-value)
* [Interaction settings](./interaction-settings)
