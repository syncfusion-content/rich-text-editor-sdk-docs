---
layout: post
title: Line Height in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Line Height extension in the TypeScript Headless Editor, including the setLineHeight and unsetLineHeight commands and valid values.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Line Height in TypeScript Headless Editor

The `lineHeightExtension` sets the line height of text blocks. It contributes the `setLineHeight` and `unsetLineHeight` commands.

The extension does not define the `lineHeight` attribute itself. The `paragraph` and `heading` nodes define that attribute and render it as an inline `line-height` style.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, basicExtensions, lineHeightExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [basicExtensions, lineHeightExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Configure the extension

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `types` | `string[]` | `['paragraph', 'heading']` | Block node types that can receive a line height. |

```ts
const editor = HeadlessEditor.create({
    extensions: [
        basicExtensions,
        lineHeightExtension.configure({
            types: ['paragraph']
        })
    ]
});
```

## Commands

| Command | Description |
|---------|-------------|
| `setLineHeight({ lineHeight })` | Sets the line height on every eligible block in the selection. |
| `unsetLineHeight()` | Removes the line height from every eligible block in the selection. |

```ts
editor.commands.setLineHeight({ lineHeight: '1.5' });
editor.commands.unsetLineHeight();
```

### Accepted values

`lineHeight` is a string that holds a positive number without a unit, used as a multiplier of the font size. Common values are `'1'`, `'1.15'`, `'1.5'`, `'2'`, `'2.5'`, and `'3'`, but any positive number such as `'1.8'` is accepted. Surrounding whitespace is trimmed.

The command rejects values with units (`'24px'`), keywords (`'normal'`), and zero or negative numbers. `canExecute` returns `false` for these values and the command does nothing.

### Check availability

`setLineHeight` is available when the payload is valid and the selection includes an eligible block. `unsetLineHeight` is available when the selection includes an eligible block that has a line height set.

```ts
if (editor.can().setLineHeight({ lineHeight: '2' })) {
    editor.commands.setLineHeight({ lineHeight: '2' });
}
```

### Read the current value

The value is stored in the `lineHeight` attribute of the block node. It is `null` when no line height is set, and the attribute is left out of the document JSON in that case.

## Rendering

The block renders the value as an inline style, for example `<p style="line-height: 1.5">`. Any existing `line-height` declaration in the block's style is replaced.
