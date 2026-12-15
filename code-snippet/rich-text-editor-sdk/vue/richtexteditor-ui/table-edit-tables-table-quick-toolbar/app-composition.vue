<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :quickToolbarSettings="quickToolbarSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, tableExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, tableExtension];

const quickToolbarSettings = {
    table: ['Row', 'Column', '|', 'MergeCells', 'CellBackgroundColor', 'Align', 'VerticalAlign', '|',
        'CellProperties', 'TableProperties', 'Styles', '|', 'Remove']
};

const toolbarSettings = { items: ['Table'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
