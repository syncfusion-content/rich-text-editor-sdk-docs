<template>
    <ejs-richtexteditor-ui
        :listSettings="listSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import { RichTextEditorUIComponent as EjsRichtexteditorUi } from '@syncfusion/ej2-vue-richtexteditor-ui';

const listSettings = {
    numberFormatListItems: [
        { id: 'NumberDecimal', text: '1, 2, 3', command: 'setListStyle', listType: 'decimal' },
        { id: 'NumberUpperRoman', text: 'I, II, III', command: 'setListStyle', listType: 'upper-roman' }
    ],
    bulletFormatListItems: [
        { id: 'BulletDisc', text: 'Disc', command: 'setListStyle', listType: 'disc' },
        { id: 'BulletSquare', text: 'Square', command: 'setListStyle', listType: 'square' }
    ]
};

const toolbarSettings = { items: ['NumberFormatList', 'BulletFormatList'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
