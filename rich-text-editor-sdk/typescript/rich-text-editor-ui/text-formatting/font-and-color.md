---
layout: post
title: Font and Color in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to change and customize font family, font size, font color and background color in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Font and Color in TypeScript Modern Rich Text Editor

The font and color tools let users change the typeface, size, text color and highlight color of selected text. Each tool is an extension in `standardExtension`.

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](../editor-configuration/basic-setup#prerequisites).

| Tool | Toolbar item | Extension | Settings property |
| --- | --- | --- | --- |
| Font family | `FontName` | `fontFamilyExtension` | `fontFamily` |
| Font size | `FontSize` | `fontSizeExtension` | `fontSize` |
| Font color | `FontColor` | `fontColorExtension` | `fontColor` |
| Background color | `BackgroundColor` | `backgroundColorExtension` | `backgroundColor` |

## Change the font family

```typescript
import { RichTextEditorUI, basicExtension, fontFamilyExtension, fontSizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fontFamilyExtension, fontSizeExtension],
    toolbarSettings: { items: ['FontName', 'FontSize', '|', 'Bold', 'Italic'] }
});
editor.appendTo('#editor');
```

The default list contains Default, Arial, Helvetica, Times New Roman and Courier New. `Default` removes the font family so the text uses the editor's font.

## Customize font family items

Set `fontFamily.items` to the fonts you want. Each item has a `text` shown in the dropdown and a `value` applied to the text. Use `fontFamily.width` to set the dropdown width.

```typescript
import { RichTextEditorUI, basicExtension, fontFamilyExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fontFamilyExtension],
    fontFamily: {
        width: '160px',
        items: [
            { text: 'Default', value: 'Default' },
            { text: 'Segoe UI', value: 'Segoe UI' },
            { text: 'Roboto', value: 'Roboto' },
            { text: 'Georgia', value: 'Georgia' }
        ]
    },
    toolbarSettings: { items: ['FontName'] }
});
editor.appendTo('#editor');
```

N> To use a web font, load it on the page (for example with a Google Fonts link) before you add it to the list.

## Change the font size

The default list contains Default, 8, 10, 12, 14, 16, 18 and 24 pixels.

## Customize font size items

```typescript
import { RichTextEditorUI, basicExtension, fontSizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fontSizeExtension],
    fontSize: {
        width: '80px',
        items: [
            { text: 'Default', value: 'Default' },
            { text: '12', value: '12px' },
            { text: '16', value: '16px' },
            { text: '20', value: '20px' },
            { text: '32', value: '32px' }
        ]
    },
    toolbarSettings: { items: ['FontSize'] }
});
editor.appendTo('#editor');
```

## Change the font color and background color

`FontColor` changes the color of the text, and `BackgroundColor` highlights it. Both open a color picker. The default font color is `#DC2626` and the default background color is `#FFF7C7`; clicking the main part of the button applies the current color.

```typescript
import { RichTextEditorUI, basicExtension, fontColorExtension, backgroundColorExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fontColorExtension, backgroundColorExtension],
    toolbarSettings: { items: ['FontColor', 'BackgroundColor'] }
});
editor.appendTo('#editor');
```

## Customize the color picker

`fontColor` and `backgroundColor` take the same settings.

| Property | Default | Description |
| --- | --- | --- |
| `default` | `'#DC2626'` (font), `'#FFF7C7'` (background) | Color applied by the main button |
| `mode` | `'Palette'` | `'Palette'` shows preset swatches; `'Picker'` shows a full color picker |
| `columns` | `5` | Number of swatches per row in the palette |
| `preset` | 25 built-in colors | Custom palettes, as an object of named color lists |
| `modeSwitcher` | `false` | Shows a button to switch between palette and picker |
| `showRecentColors` | `true` | Shows the colors the user picked recently |

```typescript
import {
    RichTextEditorUI, backgroundColorExtension, basicExtension, fontColorExtension
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fontColorExtension, backgroundColorExtension],
    fontColor: {
        default: '#1D4ED8',
        columns: 4,
        modeSwitcher: true,
        preset: { 'Brand': ['#1D4ED8', '#0F766E', '#B45309', '#BE123C', '#111827', '#6B7280', '#FFFFFF', '#000000'] }
    },
    backgroundColor: { mode: 'Picker', showRecentColors: false },
    toolbarSettings: { items: ['FontColor', 'BackgroundColor'] }
});
editor.appendTo('#editor');
```

## Apply fonts and colors programmatically

```typescript
// `editor` is the RichTextEditorUI instance created earlier on this page.
editor.commands().fontName().family('Georgia').apply();
editor.commands().fontSize().size('20px').apply();
editor.commands().fontColor().color('#1D4ED8').apply();
editor.commands().backgroundColor().color('#FFF7C7').apply();
```

## See also

* [Line height](./line-height)
* [Clear formatting](./clear-format)
* [Format painter](./format-painter)
