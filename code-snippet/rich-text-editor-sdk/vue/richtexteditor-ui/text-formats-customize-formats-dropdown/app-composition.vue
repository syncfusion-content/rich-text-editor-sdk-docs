<template>
    <ejs-richtexteditor-ui
        :format="format"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi } from '@syncfusion/ej2-vue-richtexteditor-ui';

const format = {
    width: '140px',
    items: [
        { id: 'Paragraph', text: 'Body text', command: 'paragraph' },
        { id: 'Heading 1', text: 'Title', command: 'heading1' },
        { id: 'Heading 2', text: 'Section', command: 'heading2' }
    ]
};

const toolbarSettings = { items: ['Formats'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
