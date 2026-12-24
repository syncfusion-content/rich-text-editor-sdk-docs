---
layout: post
title: Bundle Size and Performance in React Modern Rich Text Editor | Syncfusion
description: Compare the bundle size, load time and typing speed of the React Modern Rich Text Editor with different extensions, and learn how to keep the editor light.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Bundle Size and Performance in React Modern Rich Text Editor

The extensions you load decide how much code the Modern Rich Text Editor adds to your application. This page compares common sets of extensions and shows how to reduce the size.

## Bundle size by extension set

| `extensions` | Minified | Gzip |
| --- | --- | --- |
| `boldExtension` only | 1,436 KB | 356 KB |
| `basicExtension` | 1,536 KB | 378 KB |
| `basicExtension`, `imageExtension`, `tableExtension` | 1,991 KB | 487 KB |
| `standardExtension` | 3,447 KB | 855 KB |
| `standardExtension` with comments, track changes, version history and collaboration | 3,849 KB | 960 KB |

N> Sizes are for version 36.1.30 in a production build with Vite 8, where 1 KB is 1,000 bytes. They cover JavaScript only and use the TypeScript package, so they don't include a framework or its wrapper. Yjs and a collaboration provider are also extra.

## Load only the extensions you need

Start from `basicExtension` and add individual extensions. With images and tables, this is 43% smaller (gzip) than `standardExtension`.

```tsx
import { RichTextEditorUIComponent, basicExtension, imageExtension, tableExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

// Keep the array outside the component so it is not created again on every render.
const extensions = [basicExtension, imageExtension, tableExtension];

export default function App() {
    return <RichTextEditorUIComponent id="editor" extensions={extensions} />;
}
```

If the editor isn't visible when the page opens, load it with a dynamic `import()` so that its code is not part of the first download.

## Use the lite styles

The `index-lite.css` file leaves out the styles for the bigger size mode. Use it if your application doesn't use the `e-bigger` class.

| Tailwind 3 theme file | Minified | Gzip |
| --- | --- | --- |
| `richtexteditor-ui/index.css` | 2,478 KB | 354 KB |
| `richtexteditor-ui/index-lite.css` | 1,880 KB | 315 KB |

```css
@import '@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index-lite.css';
```

## Load time and typing speed

| `extensions` | Document | Create the editor | Handle one typed character |
| --- | --- | --- | --- |
| `basicExtension` | One line | 88 ms | 3 ms |
| `basicExtension` | 1,000 paragraphs | 437 ms | 9 ms |
| `standardExtension` | One line | 115 ms | 3 ms |
| `standardExtension` | 1,000 paragraphs | 453 ms | 18 ms |

With the processor slowed down four times, to act like a slower device:

| `extensions` | Document | Create the editor | Handle one typed character |
| --- | --- | --- | --- |
| `basicExtension` | One line | 395 ms | 9 ms |
| `basicExtension` | 1,000 paragraphs | 1,864 ms | 55 ms |
| `standardExtension` | One line | 606 ms | 14 ms |
| `standardExtension` | 1,000 paragraphs | 2,240 ms | 107 ms |

N> These are median times from headless Chrome on one Windows 11 computer, with 3 editor loads and 20 typed characters for each row. The typing time covers script and layout, not painting. Your results depend on the device and the content, so measure in your own application.

For long documents on slower devices, load fewer extensions.

## See also

* [Extensions](./extensions)
* [Import and export](./import-and-export)
