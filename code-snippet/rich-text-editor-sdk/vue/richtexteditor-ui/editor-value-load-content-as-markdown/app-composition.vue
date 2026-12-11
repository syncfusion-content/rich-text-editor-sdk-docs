<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        valueFormat="markdown"
        :value="value">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, markdownExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, markdownExtension];

const value = '## Release notes\n\nThe editor stores content as **Markdown**.';
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
