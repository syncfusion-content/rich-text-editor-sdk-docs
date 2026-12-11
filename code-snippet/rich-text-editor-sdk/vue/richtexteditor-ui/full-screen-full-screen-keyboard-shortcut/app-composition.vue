<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :keyBindings="keyBindings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, fullScreenExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, fullScreenExtension];

const keyBindings = { 'full-screen': 'ctrl+shift+g' };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
