<template>
    <ejs-richtexteditor-ui
        :linkSettings="linkSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi } from '@syncfusion/ej2-vue-richtexteditor-ui';

const linkSettings = {
    defaultTarget: '_self',
    linkOnPaste: false,
    allowedProtocols: ['https', 'mailto']
};

const toolbarSettings = { items: ['Link'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
