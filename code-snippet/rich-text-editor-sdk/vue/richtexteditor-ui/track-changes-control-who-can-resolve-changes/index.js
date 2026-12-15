import Vue from 'vue';
import {
    RichTextEditorUIPlugin, standardExtension, trackChangesExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

const isReviewer = false;

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :trackChangesSettings="trackChangesSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension, trackChangesExtension],
            trackChangesSettings: {
                user: { id: 'u1', name: 'Alex Morgan' },
                canResolve: (change, action) => action === 'accept' || isReviewer
            }
        };
    }
});
