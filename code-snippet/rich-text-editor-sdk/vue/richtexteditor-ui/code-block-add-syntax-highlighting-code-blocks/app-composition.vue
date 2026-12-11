<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :codeBlockSettings="codeBlockSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, codeBlockExtension, codeBlockList
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, codeBlockExtension];

const codeBlockSettings = {
    languages: codeBlockList,
    languageChange: (args) => {
        console.log(`Code block changed from ${args.previousLanguage} to ${args.language}`);
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
