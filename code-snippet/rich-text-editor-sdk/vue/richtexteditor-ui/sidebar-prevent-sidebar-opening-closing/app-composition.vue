<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @beforeSidebarOpen="onBeforeSidebarOpen">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, commentsExtension, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension, commentsExtension];

const onBeforeSidebarOpen = (args) => {
    console.log(`Opening ${args.panelId} in ${args.mode} layout`);
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
