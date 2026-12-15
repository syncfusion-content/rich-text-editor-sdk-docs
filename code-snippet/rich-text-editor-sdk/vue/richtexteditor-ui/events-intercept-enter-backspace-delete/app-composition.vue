<template>
    <ejs-richtexteditor-ui @beforeKeyAction="onBeforeKeyAction"></ejs-richtexteditor-ui>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi } from '@syncfusion/ej2-vue-richtexteditor-ui';

function submitMessage() { }

const onBeforeKeyAction = (args) => {
    if (args.key === 'Enter' && args.originalEvent.ctrlKey) {
        args.cancel = true;
        submitMessage();
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
