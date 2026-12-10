<template>
    <ejs-richtexteditor-ui :extensions="extensions"></ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, editorDefineExtension, NodeContent
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const noteExtension = editorDefineExtension({
    name: 'note',
    priority: 10,
    nodes: () => [{ name: 'note', group: 'block', content: NodeContent.inline().zeroOrMore() }],
    domSpecs: () => ({ nodes: { note: { toDOM: () => ['div', { class: 'e-note' }, 0] } } })
});

const extensions = [basicExtension, noteExtension];
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
