<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :emojiSettings="emojiSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script setup>
import {
    RichTextEditorUIComponent as EjsRichtexteditorUi, basicExtension, emojiExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const extensions = [basicExtension, emojiExtension];

const emojiSettings = {
    items: [
        { value: '👍', name: 'Thumbs up', keywords: ['approve', 'ok'], groupBy: 'Reactions' },
        { value: '❤️', name: 'Heart', keywords: ['love'], groupBy: 'Reactions' },
        { value: '✅', name: 'Done', keywords: ['check', 'complete'], groupBy: 'Status' }
    ],
    showRecent: false,
    popupWidth: '320px'
};

const toolbarSettings = { items: ['EmojiPicker'] };
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
