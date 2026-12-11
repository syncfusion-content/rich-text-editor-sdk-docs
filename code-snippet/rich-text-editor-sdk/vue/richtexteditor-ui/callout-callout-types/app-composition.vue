<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, calloutExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, calloutExtension];

const toolbarSettings = { items: ['CalloutInfo', 'CalloutWarning', 'CalloutNote'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
