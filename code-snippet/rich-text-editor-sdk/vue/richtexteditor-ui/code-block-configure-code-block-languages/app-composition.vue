<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :codeBlockSettings="codeBlockSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, codeBlockExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, codeBlockExtension];

const codeBlockSettings = {
    languages: [
        { language: 'plaintext', label: 'Plain text' },
        { language: 'typescript', label: 'TypeScript' },
        { language: 'json', label: 'JSON' }
    ]
};

const toolbarSettings = { items: ['CodeBlock'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
