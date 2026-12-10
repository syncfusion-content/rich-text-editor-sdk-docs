---
layout: post
title: Resizable Editor in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to let users resize the TypeScript Modern Rich Text Editor, set the resize direction and size limits, and handle resize events.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Resizable Editor in TypeScript Modern Rich Text Editor

Load `resizeExtension` to show a resize handle that lets users drag the editor to a new size. The extension is part of `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./basic-setup#prerequisites).

## Enable editor resizing

```typescript
import { RichTextEditorUI, basicExtension, resizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, resizeExtension]
});
editor.appendTo('#editor');
```

## Set the resize direction

`resizeSettings.direction` sets which way the editor can be resized: `'vertical'` (default), `'horizontal'` or `'both'`.

```typescript
import { RichTextEditorUI, basicExtension, resizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, resizeExtension],
    resizeSettings: { direction: 'both' }
});
editor.appendTo('#editor');
```

## Set the minimum and maximum editor size

Use `minWidth`, `maxWidth`, `minHeight` and `maxHeight` to limit how far the editor can be resized. Each accepts a number in pixels or a CSS size string.

```typescript
import { RichTextEditorUI, basicExtension, resizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, resizeExtension],
    resizeSettings: { direction: 'both', minHeight: 200, maxHeight: 800, minWidth: 400, maxWidth: '100%' }
});
editor.appendTo('#editor');
```

## Handle editor resize events

| Event | Raised | Arguments |
| --- | --- | --- |
| `resizeStart` | When the user starts resizing. Set `args.cancel` to `true` to stop the resize | `element`, `width`, `height`, `cancel` |
| `resizing` | Continuously while the user drags | `element`, `width`, `height`, `originalWidth`, `originalHeight` |
| `resizeStop` | After the user finishes resizing | `element`, `width`, `height`, `originalWidth`, `originalHeight` |

`width` and `height` are the current size in pixels; `originalWidth` and `originalHeight` are the size when the resize started.

```typescript
import { RichTextEditorUI, ResizeStopEventArgs, basicExtension, resizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, resizeExtension],
    resizeStop: (args: ResizeStopEventArgs) => {
        localStorage.setItem('editorHeight', String(args.height));
    }
});
editor.appendTo('#editor');
```

N> The same events are raised when the user resizes an image or a video in the editor.

## See also

* [Full-screen mode](./full-screen)
* [Basic setup](./basic-setup)
