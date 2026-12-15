import Vue from 'vue';
import {
    RichTextEditorUIPlugin, standardExtension, versionHistoryExtension, IndexedDbVersionHistoryStorage
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :versionHistorySettings="versionHistorySettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension, versionHistoryExtension],
            versionHistorySettings: {
                storage: new IndexedDbVersionHistoryStorage('my-app'),
                documentId: 'article-42',
                user: { id: 'u1', name: 'Alex Morgan' }
            },
            toolbarSettings: { items: ['Bold', 'Italic', '|', 'VersionHistory'] }
        };
    }
});
