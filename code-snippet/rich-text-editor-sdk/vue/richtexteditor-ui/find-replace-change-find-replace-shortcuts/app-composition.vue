<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :keyBindings="keyBindings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, findReplaceExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, findReplaceExtension];

const keyBindings = { find: 'ctrl+shift+f', replace: 'ctrl+shift+h' };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
