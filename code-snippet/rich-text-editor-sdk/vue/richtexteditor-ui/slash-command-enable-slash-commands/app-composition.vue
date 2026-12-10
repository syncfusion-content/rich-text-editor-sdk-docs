<template>
    <ejs-richtexteditor-ui :extensions="extensions"></ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, slashCommandExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, slashCommandExtension];
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
