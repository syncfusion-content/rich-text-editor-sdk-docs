<template>
    <ClientOnly>
        <ejs-richtexteditor-ui :extensions="extensions"></ejs-richtexteditor-ui>
    </ClientOnly>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension];
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css';
</style>
