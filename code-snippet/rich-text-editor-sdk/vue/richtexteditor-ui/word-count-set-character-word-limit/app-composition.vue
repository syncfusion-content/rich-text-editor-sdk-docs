<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :counterSettings="counterSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, counterExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, counterExtension];

const counterSettings = {
    characters: { limit: 500, autoTrim: true },
    words: { limit: 100 }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
