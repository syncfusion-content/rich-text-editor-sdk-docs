<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :versionHistorySettings="versionHistorySettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension, versionHistoryExtension,
    IndexedDbVersionHistoryStorage
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension, versionHistoryExtension];

const versionHistorySettings = {
    storage: new IndexedDbVersionHistoryStorage('my-app'),
    documentId: 'article-42',
    user: { id: 'u1', name: 'Alex Morgan' }
};

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'VersionHistory'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
