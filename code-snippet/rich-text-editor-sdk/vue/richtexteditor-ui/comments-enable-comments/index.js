import Vue from 'vue';
import {
    RichTextEditorUIPlugin, standardExtension, commentsExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :commentSettings="commentSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension, commentsExtension],
            commentSettings: {
                user: { id: 'u1', name: 'Alex Morgan' },
                documentId: 'article-42'
            },
            toolbarSettings: { items: ['Bold', 'Italic', '|', 'AddComment', 'ViewComments'] }
        };
    }
});
