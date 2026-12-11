<template>
    <ejs-richtexteditor-ui :keyBindings="keyBindings"></ejs-richtexteditor-ui>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi } from '@syncfusion/ej2-vue-richtexteditor-ui';

const keyBindings = {
    bold: 'alt+b',
    redo: 'ctrl+y',
    link: 'ctrl+shift+k'
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
