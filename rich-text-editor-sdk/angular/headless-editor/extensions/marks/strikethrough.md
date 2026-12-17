---
layout: post
title: Strikethrough Mark in Angular Headless Editor | Syncfusion
description: Learn how to configure the Strikethrough mark in the Angular Headless Editor, including attributes, commands, keyboard shortcuts, and Markdown input rules.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Strikethrough Mark in Angular Headless Editor

The `strikethroughExtension` registers the `strikethrough` mark, which applies strikethrough formatting to text and renders the content as an `<s>` element. It contributes the `toggleStrikethrough` command, a keyboard shortcut for toggling strikethrough, and Markdown-style input rules that convert `~~text~~` into strikethrough as the user types.

## Register the extension

```html
<div #editor></div>
```

```ts
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { HeadlessEditor, strikethroughExtension } from '@syncfusion/ej2-headless-editor';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html'
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('editor') editorRef!: ElementRef<HTMLDivElement>;
  private editor!: HeadlessEditor;

  ngAfterViewInit(): void {
    this.editor = HeadlessEditor.create({ extensions: [strikethroughExtension] });
    this.editor.mount(this.editorRef.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.editor) {
      this.editor.destroy();
    }
  }
}
```

## Configure the extension

The `strikethrough` extension exposes an `htmlAttributes` option that adds custom HTML attributes to every rendered `<s>` element. Use `.configure()` to set it:

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `htmlAttributes` | `Record<string, string>` | `{}` | Custom HTML attributes applied to the rendered `<s>` element. |

```html
<div #editor></div>
```

```ts
import { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } from '@angular/core';
import { HeadlessEditor, strikethroughExtension } from '@syncfusion/ej2-headless-editor';

@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html'
})
export class App implements AfterViewInit, OnDestroy {
  @ViewChild('editor') editorRef!: ElementRef<HTMLDivElement>;
  private editor!: HeadlessEditor;

  ngAfterViewInit(): void {
    this.editor = HeadlessEditor.create({
      extensions: [
        strikethroughExtension.configure({
          htmlAttributes: { class: 'my-custom-class' }
        })
      ]
    });
    this.editor.mount(this.editorRef.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.editor) {
      this.editor.destroy();
    }
  }
}
```

## Commands

| Command | Description |
|---------|-------------|
| `toggleStrikethrough({ removeWhenPresent }?)` | Toggles strikethrough formatting on the current selection. By default (`removeWhenPresent: true`), strikethrough is removed if any part of the selection has it. Set `removeWhenPresent` to `false` to remove strikethrough only when the whole selection has it. Otherwise, strikethrough is applied to the whole selection. |

```ts
this.editor.commands.toggleStrikethrough();

// Apply strikethrough to the whole selection when only part of it has it
this.editor.commands.toggleStrikethrough({ removeWhenPresent: false });
```

## Keyboard shortcut

| Action | Windows | Mac |
|--------|---------|-----|
| Toggle Strikethrough | <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>X</kbd> | <kbd>⌘</kbd> + <kbd>⇧</kbd> + <kbd>X</kbd> |

## Markdown input rules

The Strikethrough mark supports Markdown-style input rules using `~~text~~` syntax.

```text
Type:    ~~deprecated~~
Result:  <s>deprecated</s>
```