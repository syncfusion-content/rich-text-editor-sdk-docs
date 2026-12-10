import Vue from 'vue';
import {
    RichTextEditorUIPlugin, commentsExtension, standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

const currentUser = { id: 'u1', name: 'Alex Morgan' };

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
                user: currentUser,
                canPerform: (action, actor) => action === 'create' || actor.id === currentUser.id
            }
        };
    }
});
