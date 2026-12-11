<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :imageSettings="imageSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, imageExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, imageExtension];

const imageSettings = {
    allowedTypes: ['.png', '.jpg'],
    maxFileSize: 5000000,
    saveFormat: 'Base64',
    display: 'break',
    dimension: { width: 600, height: 'auto', maxWidth: 800 }
};

const toolbarSettings = { items: ['Image'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
