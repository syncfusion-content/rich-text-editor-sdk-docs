---
layout: post
title: Document Variable Extension in React Headless Editor | Syncfusion
description: A runnable Document Variable custom extension for the React Headless Editor that turns {{name}} tokens into styled chips.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Document Variable Extension Example in React Headless Editor

This page demonstrates how to build a custom extension using the contributors covered above: `defineExtension`, `marks`, `commands`, `inputRules`, `domSpecs`, and `keyboardShortcuts`. The extension turns a typed token like `{{customerName}}` into a styled chip, and the same chip can be inserted from a toolbar button or from the <kbd>Ctrl</kbd>+<kbd>Alt</kbd>+<kbd>V</kbd> keyboard shortcut.

## What we are building

- A `variable` mark with `name` and `value` attributes that decorates inline text.
- A registered `insertVariable` command with `canExecute` payload validation that dispatches the built-in `inputRuleMark` command at the current selection.
- A `{{name}}` input rule that converts the typed token into the `variable` mark.
- A `domSpecs` block that renders the mark as a chip and parses the same shape back.
- A keyboard shortcut that cycles through the configured variables and dispatches `insertVariable`.

The example below mounts the editor with the Document Variable extension.

{% raw %}
```jsx
<>
    <div className="variable-hint">
        Type <code>{'{{'}customerName{'}}'}</code> in the editor to convert it into a variable chip, click a button to insert one, or press <kbd>Mod</kbd>+<kbd>Alt</kbd>+<kbd>v</kbd> to cycle through the list.
    </div>

    <div id="variable-toolbar">
        {VARIABLES.map((variable) => (
            <button type="button" key={variable.name} onClick={() => insertVariable(variable)}>
                Insert {variable.label}
            </button>
        ))}
    </div>

    <div ref={editorElementRef} />
</>
```
{% endraw %}

Each variable has a `name`, a `label` and a `value`.

```jsx
import { useEffect, useRef } from 'react';
import {
  HeadlessEditor,
  basicExtensions,
  defineExtension
} from '@syncfusion/ej2-headless-editor';

const VARIABLES = [
  { name: 'customerName', label: 'Customer Name', value: 'John Smith' },
  { name: 'invoiceNumber', label: 'Invoice Number', value: 'INV-2026-0042' },
  { name: 'dueDate', label: 'Due Date', value: '2026-10-15' }
];

// Resolves a variable definition by name from the option table.
function resolveVariable(variables, name) {
  return variables.find((v) => v.name === name);
}

let editorRef = null;

// The custom command and the keyboard shortcut share the same payload:
// { name, from, to }

const variableExtension = defineExtension({
  name: 'variable',

  defineOptions: () => ({
    variables: VARIABLES
  }),

  marks() {
    return [
      {
        name: 'variable',
        attrs: [
          { name: 'name', type: 'string', default: '' },
          { name: 'value', type: 'string', default: '' }
        ]
      }
    ];
  },

  commands() {
    return [
      {
        name: 'insertVariable',
        canExecute(_ctx, payload) {
          return (
            payload !== undefined &&
            typeof payload.name === 'string' &&
            payload.name.length > 0
          );
        },
        // The custom command dispatches the built-in
        // `inputRuleMark` command through `editorRef`.
        execute(_ctx, payload) {
          const def = resolveVariable(VARIABLES, payload.name);
          if (!def) {
            return;
          }

          editorRef?.execute('inputRuleMark', {
            markType: 'variable',
            text: def.value,
            matchStart: payload.from,
            matchEnd: payload.to,
            attrs: { name: def.name, value: def.value }
          });
        }
      }
    ];
  },

  keyboardShortcuts() {
    // `this.editor` is the real `HeadlessEditor`; cycle through
    // the configured variables and dispatch the registered
    // `insertVariable` command for each press.
    const variables = this.options.variables;
    let cycleIndex = 0;

    return {
      'Mod-Alt-v': () => {
        const editor = this.editor;
        if (!editor) {
          return false;
        }

        const def = variables[cycleIndex % variables.length];
        cycleIndex += 1;

        const selection = editor.getSelection();

        return editor.execute('insertVariable', {
          name: def.name,
          from: selection.from,
          to: selection.to
        });
      }
    };
  },

  inputRules() {
    const _this = this;

    return [
      {
        id: 'variable:double-braces',
        pattern: /\{\{(\w+)\}\}$/,
        handler(ctx) {
          const name = ctx.match[1];
          const def = resolveVariable(_this.options.variables, name);

          if (!def) {
            return;
          }

          // Replace the typed token with the display value
          // and apply the `variable` mark.
          ctx.dispatchCommand('inputRuleMark', {
            markType: 'variable',
            text: def.value,
            matchStart: ctx.start,
            matchEnd: ctx.end,
            attrs: { name: def.name, value: def.value }
          });
        }
      }
    ];
  },

  domSpecs() {
    return {
      marks: {
        variable: {
          toDOM(attrs) {
            return [
              'span',
              {
                'data-type': 'variable',
                'data-name': attrs['name'],
                'class': 'variable-chip'
              },
              0
            ];
          },
          parseDOM: [
            {
              tag: 'span[data-type="variable"]',
              getAttrs(node) {
                return {
                  name: node.getAttribute('data-name') ?? '',
                  value: ''
                };
              }
            }
          ]
        }
      }
    };
  }
});

function App() {
  const editorElementRef = useRef(null);
  const editorInstanceRef = useRef(null);

  useEffect(() => {
    const editor = HeadlessEditor.create({
      enableTabKey: true,
      extensions: [basicExtensions, variableExtension]
    });

    editorInstanceRef.current = editor;
    editorRef = editor;
    editor.mount(editorElementRef.current);

    return () => {
      editor.destroy();
      editorInstanceRef.current = null;
      editorRef = null;
    };
  }, []);

  const insertVariable = (variable) => {
    const editor = editorInstanceRef.current;
    const selection = editor.getSelection();

    editor.execute('insertVariable', {
      name: variable.name,
      from: selection.from,
      to: selection.to
    });
  };

  return (
    <>
      <div className="variable-hint">
        Type <code>{'{{'}customerName{'}}'}</code> in the editor to convert it into a variable chip, click a button to insert one, or press <kbd>Mod</kbd>+<kbd>Alt</kbd>+<kbd>v</kbd> to cycle through the list.
      </div>

      <div id="variable-toolbar">
        {VARIABLES.map((variable) => (
          <button type="button" key={variable.name} onClick={() => insertVariable(variable)}>
            Insert {variable.label}
          </button>
        ))}
      </div>

      <div ref={editorElementRef} />
    </>
  );
}
```
