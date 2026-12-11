<template>
    <ejs-richtexteditor-ui
        :extensions="extensions"
        :emojiSettings="emojiSettings"
        :toolbarSettings="toolbarSettings">
    </ejs-richtexteditor-ui>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, emojiExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: "App",
    components: {
        "ejs-richtexteditor-ui": RichTextEditorUIComponent
    },
    data() {
        return {
            extensions: [basicExtension, emojiExtension],
            emojiSettings: {
                items: [
                    { value: '👍', name: 'Thumbs up', keywords: ['approve', 'ok'], groupBy: 'Reactions' },
                    { value: '❤️', name: 'Heart', keywords: ['love'], groupBy: 'Reactions' },
                    { value: '✅', name: 'Done', keywords: ['check', 'complete'], groupBy: 'Status' }
                ],
                showRecent: false,
                popupWidth: '320px'
            },
            toolbarSettings: { items: ['EmojiPicker'] }
        };
    }
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/richtexteditor-ui/index.css";
</style>
