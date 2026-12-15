<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, sourceCodeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, sourceCodeExtension];

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'SourceCode'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
