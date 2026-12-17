---
layout: post
title: Placeholder Extension in Vue Headless Editor | Syncfusion
description: Learn how to configure the Placeholder extension in the Vue Headless Editor, including hint text, empty node styling, and visibility rules.
platform: rich-text-editor-sdk
control: Headless Editor
documentation: ug
domainurl: https://help.syncfusion.com/rich-text-editor-sdk
appliesto: UI Component Suite, Rich Text Editor SDK
---

# Placeholder in Vue Headless Editor

The `placeholderExtension` displays hint text inside empty editor nodes to guide users where content should be entered.

## Register the extension

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { HeadlessEditor, placeholderExtension, paragraphExtension } from '@syncfusion/ej2-headless-editor';

const editorContainer = ref<HTMLDivElement | null>(null);
let editor: HeadlessEditor | null = null;
onMounted(() => {
    if (!editorContainer.value) {
        return;
    }
    editor = HeadlessEditor.create({
        extensions: [placeholderExtension, paragraphExtension]
    });
    editor.mount(editorContainer.value);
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
import { HeadlessEditor, placeholderExtension, paragraphExtension } from '@syncfusion/ej2-headless-editor';

export default defineComponent({
    data() {
        return {
            editor: null as HeadlessEditor | null
        };
    },
    mounted() {
        const editor = HeadlessEditor.create({
            extensions: [placeholderExtension, paragraphExtension]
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

## Configure placeholder options

The `placeholder` extension exposes options for hint text and visibility rules:

| Option | Description | Default |
|--------|-------------|---------|
| `placeholder` | Hint text shown in empty nodes. Can be a static string or a function that returns text based on the node context. | `'Write something...'` |
| `emptyNodeClass` | CSS class applied to empty nodes. Can be a static class name or a function that returns a class name based on the node context. | `'e-placeholder-is-empty'` |
| `emptyEditorClass` | CSS class applied to the editor root element when the entire editor is empty. | `'e-placeholder-is-editor-empty'` |
| `dataAttribute` | HTML data attribute name used to store the placeholder text on DOM elements. The value can be read by CSS `::before` pseudo elements. | `'data-placeholder'` |
| `showOnlyCurrent` | When `true`, the placeholder is shown only for the node containing the active cursor. | `true` |
| `showOnlyWhenEditable` | When `true`, the placeholder is displayed only when the editor is in editable mode. | `true` |
| `includeChildren` | When `true`, the placeholder is shown for parent nodes containing only empty child nodes. | `true` |
| `showOnlyWhenEditorEmpty` | When `true`, the placeholder is shown only when the entire editor is empty. | `true` |

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { HeadlessEditor, placeholderExtension, paragraphExtension } from '@syncfusion/ej2-headless-editor';

const editorContainer = ref<HTMLDivElement | null>(null);
let editor: HeadlessEditor | null = null;
onMounted(() => {
    if (!editorContainer.value) {
        return;
    }
    editor = HeadlessEditor.create({
        extensions: [paragraphExtension,
            placeholderExtension.configure({
                placeholder: 'Start typing...',
                emptyNodeClass: 'is-empty',
                showOnlyCurrent: true
            })
        ]
    });
    editor.mount(editorContainer.value);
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
import { HeadlessEditor, placeholderExtension, paragraphExtension } from '@syncfusion/ej2-headless-editor';

export default defineComponent({
    data() {
        return {
            editor: null as HeadlessEditor | null
        };
    },
    mounted() {
        const editor = HeadlessEditor.create({
            extensions: [paragraphExtension,
                placeholderExtension.configure({
                    placeholder: 'Start typing...',
                    emptyNodeClass: 'is-empty',
                    showOnlyCurrent: true
                })
            ]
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

The `placeholder` and `emptyNodeClass` options accept either a string or a function that returns a string. Use a function to render context specific hints, for example:

```ts
placeholderExtension.configure({
    placeholder: (context) => `Write a ${context.node.type.name}...`
})
```

## Update the placeholder at runtime

You can change the placeholder after the editor is created, without recreating the editor or changing the document. The `placeholder` extension exposes these methods on `editor.storage.placeholder`:

| Method | Description |
|--------|-------------|
| `setPlaceholder(value)` | Replaces the global placeholder. A string sets the text, an empty string hides the placeholder, and `null` restores the initial `placeholder` option. Node specific placeholders are kept. |
| `getPlaceholder()` | Returns an object with the placeholder text currently used for each node type. A node type with no placeholder has an empty string. Changing the returned object does not change the editor. |
| `setNodePlaceholder(placeholders)` | Sets the placeholder for specific node types. A string overrides the global placeholder for that node type, and `null` removes the override. Other node types are not changed. |

```ts
// Change the global placeholder
editor.storage.placeholder.setPlaceholder('Start writing your article...');

// Use a different placeholder for headings and paragraphs
editor.storage.placeholder.setNodePlaceholder({
    heading1: 'Enter the title...',
    paragraph: 'Write something...'
});

// Remove the heading override
editor.storage.placeholder.setNodePlaceholder({ heading1: null });

// Read the placeholder used for each node type
console.log(editor.storage.placeholder.getPlaceholder());

// Restore the placeholder from the extension options
editor.storage.placeholder.setPlaceholder(null);
```

The node type keys are `paragraph`, `heading1` to `heading6`, `blockquote`, `codeBlock`, `image`, `callout`, `collapsibleHeader`, `collapsibleBody`, `bulletList`, `orderedList`, `taskList`, `tableCell`, and `tableHeader`. A node specific placeholder takes precedence over the global placeholder.
