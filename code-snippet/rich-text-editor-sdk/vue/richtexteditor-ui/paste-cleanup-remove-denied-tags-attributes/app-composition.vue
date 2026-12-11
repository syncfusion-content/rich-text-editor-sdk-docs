<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :pasteCleanupSettings="pasteCleanupSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, pasteCleanupExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, pasteCleanupExtension];

const pasteCleanupSettings = {
    deniedTags: ['iframe', 'object', 'form'],
    deniedAttrs: ['class', 'id', 'title']
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
