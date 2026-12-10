<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :slashCommandSettings="slashCommandSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension];

const slashCommandSettings = { popupWidth: '360px', popupHeight: 400 };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
