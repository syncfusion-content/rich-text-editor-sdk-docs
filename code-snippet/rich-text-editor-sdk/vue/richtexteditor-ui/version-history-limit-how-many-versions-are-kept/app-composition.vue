<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :versionHistorySettings="versionHistorySettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, IndexedDbVersionHistoryStorage, standardExtension,
    versionHistoryExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension, versionHistoryExtension];

const versionHistorySettings = {
    storage: new IndexedDbVersionHistoryStorage('my-app'),
    autoSnapshot: { debounceMs: 5000 },
    retention: { enable: true, maxCount: 50 }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
