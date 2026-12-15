<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @beforeCommandExecute="onBeforeCommandExecute">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, importExportExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, importExportExtension];

const onBeforeCommandExecute = (args) => {
    if (args.command === 'exportHtml') {
        args.value.fileName = 'Article-' + new Date().toISOString().slice(0, 10) + '.html';
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
