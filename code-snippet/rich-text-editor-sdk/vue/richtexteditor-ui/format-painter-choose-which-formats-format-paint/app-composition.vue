<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :formatPainterSettings="formatPainterSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension];

const formatPainterSettings = {
    exclude: { blocks: ['*'], attributes: { textStyle: ['fontSize'] } }
};

const toolbarSettings = { items: ['FormatPainter'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
