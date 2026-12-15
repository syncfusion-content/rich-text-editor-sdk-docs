<template>
    <ejs-richtexteditor-ui @selectionChanged="onSelectionChanged"></ejs-richtexteditor-ui>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi } from '@syncfusion/ej2-vue-richtexteditor-ui';

const onSelectionChanged = (args) => {
    if (!args.empty) {
        console.log(`Selected: "${args.text}" (${args.from}-${args.to})`);
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
