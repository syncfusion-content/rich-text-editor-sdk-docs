<template>
    <ejs-richtexteditor-ui
        @beforeCommandExecute="onBeforeCommandExecute"
        @commandExecuted="onCommandExecuted">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi } from '@syncfusion/ej2-vue-richtexteditor-ui';

const onBeforeCommandExecute = (args) => {
    if (args.command === 'bold' && args.source === 'keyboard') {
        args.cancel = true;
    }
};

const onCommandExecuted = (args) => {
    console.log(`${args.command}: ${args.status}`);
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
