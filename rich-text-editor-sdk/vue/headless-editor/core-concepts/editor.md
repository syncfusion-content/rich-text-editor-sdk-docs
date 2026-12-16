---
layout: post
title: Editor in Vue Headless Editor | Syncfusion
description: Learn how to create, mount, configure, and dispose a HeadlessEditor instance inside a Vue component using the Vue Headless Editor.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Editor in Vue Headless Editor

The `HeadlessEditor` class is the single entry point for the Headless Editor. You create one with `HeadlessEditor.create()`, mount it into a DOM container, interact with it through commands, observe it through events, and dispose it with `destroy()`.

## Creating an editor

Use the static `HeadlessEditor.create()` method to instantiate the editor. The constructor is internal and `create()` is the only public way to obtain an instance.

```ts
import { HeadlessEditor, basicExtensions } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    extensions: [basicExtensions]
});
```

The `create()` call returns a fully initialized editor that is ready to mount. It is not attached to the DOM until you call `mount()`.

## Editor configuration

`HeadlessEditor.create()` accepts an `EditorConfig` object that controls initial content, extensions, behavior toggles, lifecycle hooks, and integrations.

### Initial content and extensions

Use `document` or `content` to provide a starting document, and `extensions` to enable features such as bold, headings, lists, and tables.

```ts
import { HeadlessEditor, basicExtensions } from '@syncfusion/ej2-headless-editor';

const editor = HeadlessEditor.create({
    content: '<h1>Welcome</h1><p>Start typing...</p>',
    extensions: [basicExtensions]
});
```

### Behavior toggles

| Property | Purpose |
|----------|---------|
| `autofocus` | Focus the editor automatically when it is mounted. |
| `readOnly` | Render the editor in read only mode. |
| `enableInputRules` | Enable markdown style autoformatting (default `true`). |
| `enableTabKey` | Enable Tab and Shift+Tab behavior (default `true`). |
| `autoSaveSelectionOnBlur` | Save the selection when the editor loses focus. |
| `textDirection` | Set the text direction of the editor to `'ltr'` or `'rtl'` (default `'ltr'`). |

```ts
const editor = HeadlessEditor.create({
    extensions: [basicExtensions],
    autofocus: 'start',
    readOnly: false,
    enableInputRules: true,
    textDirection: 'rtl'
});
```

`textDirection: 'rtl'` adds the `e-rtl` CSS class to the editor root, and `'ltr'` removes it. The setting changes only the editor styling. It does not change the document content, the selection, or the undo history.

### Lifecycle hooks

`EditorConfig` exposes lifecycle callbacks such as `created`, `destroyed`, `contentChanged`, `selectionChanged`, `focus`, and `blur`. These are wired to the same named public events on the editor instance.

```ts
const editor = HeadlessEditor.create({
    extensions: [basicExtensions],
    created: () => {
        console.log('Editor is ready.');
    },
    contentChanged: (args) => {
        console.log('Document changed.');
    }
});
```

`EditorConfig` also exposes the `beforeCommandExecute` and `commandExecuted` callbacks, which run around every command. For details, see [Command events](commands#command-events).

For the full list of events and their payloads, see the `Events` api.

## Mounting inside a Vue component

In Vue, the editor is created inside `onMounted` (Composition API) or `mounted` (Options API) so it has access to a real DOM element and destroyed inside `onBeforeUnmount` or `beforeUnmount` to release resources.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { HeadlessEditor, basicExtensions } from '@syncfusion/ej2-headless-editor';

const editorContainer = ref<HTMLDivElement | null>(null);
let editor: HeadlessEditor | null = null;

onMounted(() => {
    editor = HeadlessEditor.create({
        extensions: [basicExtensions]
    });
    editor.mount(editorContainer.value!);
});

onBeforeUnmount(() => editor?.destroy());
</script>

<template>
    <div ref="editorContainer"></div>
</template>
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<script lang="ts">
import { defineComponent, markRaw } from 'vue';
import { HeadlessEditor, basicExtensions } from '@syncfusion/ej2-headless-editor';

export default defineComponent({
    data() {
        return {
            editor: null as HeadlessEditor | null
        };
    },
    mounted() {
        const editor = HeadlessEditor.create({
            extensions: [basicExtensions]
        });
        this.editor = markRaw(editor);
        editor.mount(this.$refs.editorContainer as HTMLDivElement);
    },
    beforeUnmount() {
        this.editor?.destroy();
    }
});
</script>

<template>
    <div ref="editorContainer"></div>
</template>
{% endhighlight %}
{% endtabs %}

## Mounting and unmounting

Use `mount()` to attach the editor to a DOM container, and `unmount()` to detach it.

```ts
const container = document.getElementById('editor');

editor.mount(container);
```

```ts
editor.unmount();
```

After `unmount()`, the editor's state, including the document, selection, and history, is preserved. You can re-attach the same instance to the same container or to a different one by calling `mount()` again.

## Disposing an editor

Use `destroy()` to release the editor and all of its resources. After `destroy()` the instance is unusable; create a new one with `HeadlessEditor.create()` if you need another editor.

```ts
editor.destroy();
```

`destroy()` is safe to call more than once. In a Vue component, the recommended pattern is to destroy the editor inside `onBeforeUnmount` (Composition API) or `beforeUnmount` (Options API).

## Updating configuration after creation

A small set of behavior toggles can be updated at runtime with `setOptions()`. Updates take effect immediately on the live editor.

```ts
editor.setOptions({
    readOnly: true,
    autoSaveSelectionOnBlur: true
});
```

The properties supported by `setOptions()` are:

| Property | Effect |
|----------|--------|
| `readOnly` | Switches the editor in and out of read only mode. |
| `autofocus` | Updates the autofocus behavior for the next mount. |
| `autoSaveSelectionOnBlur` | Enables or disables selection auto save. |
| `enableInputRules` | Enables or disables markdown style input rules. |
| `enableTabKey` | Enables or disables Tab and Shift+Tab behavior. |
| `textDirection` | Switches the editor between `'left to right'` and `'right to left'`. |

### Changing text direction

Call `setOptions()` with `textDirection` to switch the editor between left to right and right to left. The change applies immediately, without recreating the editor.

```ts
editor.setOptions({ textDirection: 'rtl' });
```

Structural properties such as `document`, `content`, `extensions`, and `clipboard` cannot be changed after creation. To change them, destroy the editor and create a new one.

## Getting the selection context

Use `getSelectionContext()` to read the formatting marks and the structural node at the current selection. This is useful for keeping a toolbar in sync with the cursor.

```ts
const context = editor.getSelectionContext();

console.log(context.marks);
console.log(context.node);
```

`getSelectionContext()` returns a `SelectionContext` object with two properties:

| Property | Description |
|----------|-------------|
| `marks` | The marks at the start of the selection. Each entry has a `type`, its `attrs`, and a `state`. |
| `node` | The focused structural node, or `null` when the selection does not focus one (for example, after a select all). |

A `state` is `'active'` when the mark or node applies across the whole selection. A mark's state is `'mixed'` when its attributes differ, or it is missing, in part of the selection. A node's state is `'mixed'` when the selection starts in the focused node and ends in a different structural node.

The `node` property is a `SelectionNode` with these properties:

| Property | Description |
|----------|-------------|
| `type` | The node type name, such as `paragraph` or `bulletList`. |
| `attrs` | The attributes of the node. |
| `state` | `'active'` or `'mixed'`. |
| `listDepth` | The nesting level of a list node. It is set only for `bulletList`, `orderedList`, and `taskList`. The outermost list is `0`, and a list nested directly inside it is `1`. |
| `parent` | The nearest structural ancestor, as another `SelectionNode`. Following `parent` walks outward through the hierarchy. Wrapper nodes such as `listItem`, `taskItem`, `tableCell`, `tableRow`, `collapsibleHeader`, and `collapsibleBody` are skipped. |

```ts
// Cursor in a paragraph inside a bullet list nested in another bullet list
const { node } = editor.getSelectionContext();

console.log(node?.type);                    // 'paragraph'
console.log(node?.parent?.type);            // 'bulletList'
console.log(node?.parent?.listDepth);       // 1
console.log(node?.parent?.parent?.type);    // 'bulletList'
console.log(node?.parent?.parent?.listDepth); // 0
```

### Migrate from the `nodes` array

`SelectionContext` now returns a single `node` instead of a `nodes` array. Read the focused node from `node`, and walk the `parent` chain to reach its ancestors. Each `SelectionNode` in the chain also carries its own `state`, and list nodes carry `listDepth`, which now starts at `0` for the outermost list.

```ts
// Before
const { nodes } = editor.getSelectionContext();

// After
const { node } = editor.getSelectionContext();
for (let current = node; current; current = current.parent) {
    console.log(current.type);
}
```
