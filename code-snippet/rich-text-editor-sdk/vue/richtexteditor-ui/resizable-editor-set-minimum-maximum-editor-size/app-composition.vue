<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :resizeSettings="resizeSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, resizeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, resizeExtension];

const resizeSettings = { direction: 'both', minHeight: 200, maxHeight: 800, minWidth: 400, maxWidth: '100%' };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
