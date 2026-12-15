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

const currentUser = { id: 'u1', name: 'Alex Morgan' };

const extensions = [standardExtension, commentsExtension];

const commentSettings = {
    user: currentUser,
    canPerform: (action, actor) => action === 'create' || actor.id === currentUser.id
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
