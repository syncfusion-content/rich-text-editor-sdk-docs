<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :commentSettings="commentSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, commentsExtension, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [standardExtension, commentsExtension];

const commentSettings = {
    user: { id: 'u1', name: 'Alex Morgan' },
    commentChange: (args) => {
        console.log(args.action, args.threadId);
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
