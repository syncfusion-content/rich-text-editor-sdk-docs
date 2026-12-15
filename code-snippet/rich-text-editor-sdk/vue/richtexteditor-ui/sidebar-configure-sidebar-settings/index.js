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
            :sidebarSettings="sidebarSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension, commentsExtension],
            commentSettings: { user: { id: 'u1', name: 'Alex' } },
            sidebarSettings: { position: 'Right', type: 'Auto', width: '320px' },
            toolbarSettings: { items: ['Bold', 'Italic', '|', 'AddComment', 'ViewComments'] }
        };
    }
});
