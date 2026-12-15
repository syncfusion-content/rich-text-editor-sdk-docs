<template>
    <ejs-richtexteditor-ui
        ref="editor"
        :extensions="extensions"
        @beforeCommandExecute="onBeforeCommandExecute">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import { ref } from 'vue';
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, printExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const editor = ref(null);

const extensions = [basicExtension, printExtension];

const onBeforeCommandExecute = (args) => {
    if (args.command === 'print' && editor.value.ej2Instances.getText().trim() === '') {
        args.cancel = true;
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
