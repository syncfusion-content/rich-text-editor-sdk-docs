<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :fontFamily="fontFamily"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, fontFamilyExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, fontFamilyExtension];

const fontFamily = {
    width: '160px',
    items: [
        { text: 'Default', value: 'Default' },
        { text: 'Segoe UI', value: 'Segoe UI' },
        { text: 'Roboto', value: 'Roboto' },
        { text: 'Georgia', value: 'Georgia' }
    ]
};

const toolbarSettings = { items: ['FontName'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
