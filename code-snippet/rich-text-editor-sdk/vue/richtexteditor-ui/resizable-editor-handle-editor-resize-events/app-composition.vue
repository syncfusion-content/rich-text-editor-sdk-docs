<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @resizeStop="onResizeStop">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, resizeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, resizeExtension];

const onResizeStop = (args) => {
    localStorage.setItem('editorHeight', String(args.height));
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
