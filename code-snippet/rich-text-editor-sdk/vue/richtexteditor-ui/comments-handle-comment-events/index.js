import Vue from 'vue';
import {
    RichTextEditorUIPlugin, commentsExtension, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :commentSettings="commentSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension, commentsExtension],
            commentSettings: {
                user: { id: 'u1', name: 'Alex Morgan' },
                commentChange: (args) => {
                    console.log(args.action, args.threadId);
                }
            }
        };
    }
});
