---
layout: post
title: Underline Mark in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Underline mark in the TypeScript Headless Editor, including attributes, commands, keyboard shortcuts, and input rules.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Underline Mark in TypeScript Headless Editor

The `underlineExtension` registers the `underline` mark, which applies underline formatting to text and renders the content as a `<u>` element. It contributes the `toggleUnderline` command, a keyboard shortcut for toggling underline, and input rules that convert `++text++` into underline as the user types.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, underlineExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [underlineExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Configure the extension

The `underline` extension exposes an `htmlAttributes` option that adds custom HTML attributes to every rendered `<u>` element. Use `.configure()` to set it:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `htmlAttributes` | `Record<string, string>` | `{}` | Custom HTML attributes applied to the rendered `<u>` element. |

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, underlineExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        underlineExtension.configure({
            htmlAttributes: { class: 'my-custom-class' }
        })
    ]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Commands

| Command | Description |
|---------|-------------|
| `toggleUnderline({ removeWhenPresent }?)` | Toggles underline formatting on the current selection. By default (`removeWhenPresent: true`), underline is removed if any part of the selection is underlined. Set `removeWhenPresent` to `false` to remove underline only when the whole selection is underlined. Otherwise, underline is applied to the whole selection. |

```ts
editor.commands.toggleUnderline();

// Apply underline to the whole selection when only part of it is underlined
editor.commands.toggleUnderline({ removeWhenPresent: false });
```

## Keyboard shortcut

| Action | Windows | Mac |
|--------|---------|-----|
| Toggle Underline | <kbd>Ctrl</kbd> + <kbd>U</kbd> | <kbd>⌘</kbd> + <kbd>U</kbd> |

## Input rules

The Underline mark supports `++text++` syntax for inline conversion.

```text
Type:    ++draft++
Result:  <u>draft</u>
```