<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :lineHeight="lineHeight"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, lineHeightExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, lineHeightExtension];

const lineHeight = { supportAllValues: true };

const toolbarSettings = { items: ['LineHeight'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
