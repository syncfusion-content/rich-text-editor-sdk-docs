<template>
    <ejs-richtexteditor-ui valueFormat="json" :value="value"></ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, EditorDocument
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const content = {
    type: 'document',
    schemaVersion: 1,
    attrs: {},
    marks: [],
    children: [
        { type: 'heading', attrs: { level: 2 }, children: [{ type: 'text', text: 'Release notes' }] },
        {
            type: 'paragraph',
            children: [
                { type: 'text', text: 'The editor stores content as a ' },
                { type: 'text', text: 'JSON document', marks: [{ type: 'bold' }] },
                { type: 'text', text: '.' }
            ]
        }
    ]
};

const value = content;
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
