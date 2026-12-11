<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        fullScreenMode="document"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, fullScreenExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, fullScreenExtension];

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'FullScreen'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
