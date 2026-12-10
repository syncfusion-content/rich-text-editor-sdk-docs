---
layout: post
title: Custom Extensions in TypeScript Modern Rich Text Editor | Syncfusion
description: Learn how to create custom editor extensions with nodes, marks, commands and shortcuts, and custom UI extensions, in the TypeScript Modern Rich Text Editor.
platform: rich-text-editor-sdk
control: Modern Rich Text Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk/
---

# Custom Extensions in TypeScript Modern Rich Text Editor

You can add your own features to the Modern Rich Text Editor with the same extension system the built-in features use. There are two kinds of custom extensions:

N> The samples on this page assume the package, a theme and a host element are set up. See [Prerequisites](./editor-configuration/basic-setup#prerequisites).

| Kind | Create with | Use for |
| --- | --- | --- |
| Editor extension | `editorDefineExtension()` | New content types (nodes and marks), commands, input rules and keyboard shortcuts |
| UI extension | `editorDefineUIExtension()` | UI around the editor, such as a status bar or a custom panel |

Both return a handle that you list in the `extensions` property, like a built-in extension.

## Create a custom editor extension

`editorDefineExtension()` takes an object with these fields:

| Field | Description |
| --- | --- |
| `name` | Unique name of the extension. Required |
| `priority` | Load order relative to other extensions |
| `nodes` | Block or inline node types the extension adds |
| `marks` | Inline marks the extension adds |
| `domSpecs` | How the nodes and marks are rendered to and parsed from HTML |
| `nodeViews` | Custom renderers for nodes |
| `commands` | Commands the extension provides |
| `inputRules` | Typing patterns that trigger formatting |
| `keyboardShortcuts` | Keyboard shortcuts |

Any other field causes an error. The types of these fields, such as `NodeDefinition`, `MarkDefinition`, `Command` and `NodeContent`, are exported from `@syncfusion/ej2-richtexteditor-ui`.

### Add a custom node

This extension adds a `note` block rendered as `<div class="e-note">`.

```typescript
import { RichTextEditorUI, basicExtension, editorDefineExtension, NodeContent } from '@syncfusion/ej2-richtexteditor-ui';

const noteExtension = editorDefineExtension({
    name: 'note',
    priority: 10,
    nodes: () => [{ name: 'note', group: 'block', content: NodeContent.inline().zeroOrMore() }],
    domSpecs: () => ({ nodes: { note: { toDOM: () => ['div', { class: 'e-note' }, 0] } } })
});

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, noteExtension]
});
editor.appendTo('#editor');
```

### Add a command and a keyboard shortcut

```typescript
import {
    RichTextEditorUI, basicExtension, editorDefineExtension,
    ExtensionDefinition, Command, CommandContext, ExtensionScope
} from '@syncfusion/ej2-richtexteditor-ui';

const blockCounter: ExtensionDefinition = {
    name: 'blockCounter',
    commands: (): Command[] => [{
        name: 'countBlocks',
        canExecute: (context: CommandContext): boolean => !!context.document,
        execute: (context: CommandContext): void => {
            console.log('Count the blocks of the document here.');
        }
    }],
    keyboardShortcuts: function (this: ExtensionScope) {
        const scope: ExtensionScope = this;
        return {
            'Mod-Shift-y': (): boolean => {
                (scope.editor as any).execute('countBlocks');
                return true;
            }
        };
    }
};

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, editorDefineExtension(blockCounter)]
});
editor.appendTo('#editor');
```

The handle can't be changed after it is created; to change an extension, call `editorDefineExtension()` again. You can list the same handle in several editors.

## Create a custom UI extension

`editorDefineUIExtension()` takes a `name`, optional `defaultOptions` and a `create(editor, context, options)` function. `create` runs once when the editor renders, after the toolbar is built and before the `created` event. It returns an object with a `destroy()` method, which the editor calls when it is destroyed.

```typescript
import {
    RichTextEditorUI, basicExtension, editorDefineUIExtension,
    EditorUIExtensionContext, EditorUIExtensionInstance, EditorTemplateView
} from '@syncfusion/ej2-richtexteditor-ui';

const wordCountBar = editorDefineUIExtension<{ template: string }>({
    name: 'wordCountBar',
    defaultOptions: { template: '<span>${words} words</span>' },
    create: (editor: RichTextEditorUI, context: EditorUIExtensionContext, options: { template: string }): EditorUIExtensionInstance => {
        const bar: HTMLElement = document.createElement('div');
        editor.element.appendChild(bar);
        const count = (): Object => ({ words: editor.getText().split(/\s+/).filter(Boolean).length });
        const view: EditorTemplateView = context.renderTemplate(options.template, count(), bar);
        const update = (): void => view.update(count());
        editor.addEventListener('change', update);
        return {
            destroy: (): void => {
                editor.removeEventListener('change', update);
                view.destroy();
                bar.remove();
            }
        };
    }
});

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, wordCountBar]
});
editor.appendTo('#editor');
```

### Render templates in a UI extension

`context.renderTemplate(template, data, target)` renders a template into an element and returns a view with `update(data)` and `destroy()`. The template can be a string or, in the Angular, React and Vue wrappers, a framework template. Templates left rendered are cleaned up when the editor is destroyed.

## Add toolbar items for a custom extension

Toolbar and slash command items are not part of an extension. Add a [custom toolbar item](./toolbar/custom-toolbar-items) or a custom slash command item, and run your feature from its click handler.

## Use Headless Editor extensions directly

A Headless Editor extension definition can be listed in `extensions` as is. The editor passes it to the Headless Editor without checking its fields. See [Headless Editor integration](./headless-editor-integration).

## See also

* [Extensions](./extensions)
* [Headless Editor integration](./headless-editor-integration)
