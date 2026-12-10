<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, checklistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, checklistExtension];

const toolbarSettings = { items: ['NumberFormatList', 'BulletFormatList', 'Checklist'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
