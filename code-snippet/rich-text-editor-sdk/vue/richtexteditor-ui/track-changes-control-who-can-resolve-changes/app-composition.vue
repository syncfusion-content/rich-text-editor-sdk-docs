<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :trackChangesSettings="trackChangesSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension, trackChangesExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const isReviewer = false;

const extensions = [standardExtension, trackChangesExtension];

const trackChangesSettings = {
    user: { id: 'u1', name: 'Alex Morgan' },
    canResolve: (change, action) => action === 'accept' || isReviewer
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
