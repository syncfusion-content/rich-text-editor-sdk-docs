<template>
    <ejs-richtexteditor-ui valueFormat="html" :value="value"></ejs-richtexteditor-ui>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi } from '@syncfusion/ej2-vue-richtexteditor-ui';

const value = '<h2>Release notes</h2><p>The editor stores content as <strong>HTML</strong>.</p>';
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
