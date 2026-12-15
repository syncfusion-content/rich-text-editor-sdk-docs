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
                itemSelect: (args) => {
                    if (args.item.value === '👎') {
                        args.cancel = true;
                    }
                }
            },
            toolbarSettings: { items: ['EmojiPicker'] }
        };
    }
});
