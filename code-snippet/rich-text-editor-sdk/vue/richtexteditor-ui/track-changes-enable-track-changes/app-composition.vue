<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :trackChangesSettings="trackChangesSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension, trackChangesExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension, trackChangesExtension];

const trackChangesSettings = {
    user: { id: 'u1', name: 'Alex Morgan', color: '#2563EB' }
};

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'TrackChanges'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
