<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        @beforeDialogOpen="onBeforeDialogOpen">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const userCanUpload = false;

const extensions = [standardExtension];

const onBeforeDialogOpen = (args) => {
    if (args.source === 'Image' && !userCanUpload) {
        args.cancel = true;
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
