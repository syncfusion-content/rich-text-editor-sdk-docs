<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @afterPasteCleanup="onAfterPasteCleanup">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, pasteCleanupExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, pasteCleanupExtension];

const onAfterPasteCleanup = (args) => {
    console.log(`Pasted from ${args.pasteSource}`);
    args.value = args.value.replace(/Confidential/g, '');
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
