<template>
    <ejs-richtexteditor-ui
        :readOnly="true"
        valueFormat="html"
        :value="value">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi } from '@syncfusion/ej2-vue-richtexteditor-ui';

const value = '<p>This content cannot be edited.</p>';
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
