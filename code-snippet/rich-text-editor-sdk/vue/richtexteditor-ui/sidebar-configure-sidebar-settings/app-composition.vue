<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :commentSettings="commentSettings"
        :sidebarSettings="sidebarSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, standardExtension, commentsExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension, commentsExtension];

const commentSettings = { user: { id: 'u1', name: 'Alex' } };

const sidebarSettings = { position: 'Right', type: 'Auto', width: '320px' };

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'AddComment', 'ViewComments'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
