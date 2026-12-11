<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, collapsibleExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, collapsibleExtension];

const toolbarSettings = { items: ['Formats', '|', 'Collapsible'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
