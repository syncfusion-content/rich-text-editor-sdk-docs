<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :clearFormatSettings="clearFormatSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, clearFormatExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, clearFormatExtension];

const clearFormatSettings = { clearInlineFormat: true, clearBlockFormat: true };

const toolbarSettings = { items: ['Formats', 'Bold', '|', 'ClearFormat'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
