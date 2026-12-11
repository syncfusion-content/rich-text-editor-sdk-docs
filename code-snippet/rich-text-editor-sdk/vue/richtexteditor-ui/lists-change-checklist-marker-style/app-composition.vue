<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :listSettings="listSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, checklistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, checklistExtension];

const listSettings = { checklistType: 'Circle' };

const toolbarSettings = { items: ['Checklist'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
