<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :fontSize="fontSize"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, fontSizeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, fontSizeExtension];

const fontSize = {
    width: '80px',
    items: [
        { text: 'Default', value: 'Default' },
        { text: '12', value: '12px' },
        { text: '16', value: '16px' },
        { text: '20', value: '20px' },
        { text: '32', value: '32px' }
    ]
};

const toolbarSettings = { items: ['FontSize'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
