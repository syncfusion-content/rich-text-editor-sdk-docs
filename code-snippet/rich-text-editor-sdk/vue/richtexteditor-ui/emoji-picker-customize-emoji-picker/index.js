import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, emojiExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :emojiSettings="emojiSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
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
});
