---
layout: post
title: Strikethrough Mark in TypeScript Headless Editor | Syncfusion
description: Learn how to configure the Strikethrough mark in the TypeScript Headless Editor, including attributes, commands, keyboard shortcuts, and Markdown input rules.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Strikethrough Mark in TypeScript Headless Editor

The `strikethroughExtension` registers the `strikethrough` mark, which applies strikethrough formatting to text and renders the content as an `<s>` element. It contributes the `toggleStrikethrough` command, a keyboard shortcut for toggling strikethrough, and Markdown-style input rules that convert `~~text~~` into strikethrough as the user types.

## Register the extension

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, strikethroughExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [strikethroughExtension]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Configure the extension

The `strikethrough` extension exposes an `htmlAttributes` option that adds custom HTML attributes to every rendered `<s>` element. Use `.configure()` to set it:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `htmlAttributes` | `Record<string, string>` | `{}` | Custom HTML attributes applied to the rendered `<s>` element. |

```html
<div id="editor"></div>
```

```ts
import { HeadlessEditor, strikethroughExtension } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [
        strikethroughExtension.configure({
            htmlAttributes: { class: 'my-custom-class' }
        })
    ]
});

editor.mount(document.getElementById('editor') as HTMLElement);
```

## Commands

| Command | Description |
|---------|-------------|
| `toggleStrikethrough({ removeWhenPresent }?)` | Toggles strikethrough formatting on the current selection. By default (`removeWhenPresent: true`), strikethrough is removed if any part of the selection has it. Set `removeWhenPresent` to `false` to remove strikethrough only when the whole selection has it. Otherwise, strikethrough is applied to the whole selection. |

```ts
editor.commands.toggleStrikethrough();

// Apply strikethrough to the whole selection when only part of it has it
editor.commands.toggleStrikethrough({ removeWhenPresent: false });
```

## Keyboard shortcut

| Action | Windows | Mac |
|--------|---------|-----|
| Toggle Strikethrough | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd> | <kbd>⌘</kbd> + <kbd>⇧</kbd> + <kbd>X</kbd> |

## Input rules

The Strikethrough mark supports Markdown-style input rules using `~~text~~` syntax.

```text
Type:    ~~deprecated~~
Result:  <s>deprecated</s>
```