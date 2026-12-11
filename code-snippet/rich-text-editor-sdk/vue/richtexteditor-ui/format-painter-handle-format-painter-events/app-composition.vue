<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @formatPainterStateChange="onFormatPainterStateChange">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension];

const onFormatPainterStateChange = (args) => {
    console.log(`Format painter: ${args.previousMode} -> ${args.mode}`);
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
