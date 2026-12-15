<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, toUpperCaseExtension,
    toLowerCaseExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, toUpperCaseExtension, toLowerCaseExtension];

const toolbarSettings = { items: ['UpperCase', 'LowerCase'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
