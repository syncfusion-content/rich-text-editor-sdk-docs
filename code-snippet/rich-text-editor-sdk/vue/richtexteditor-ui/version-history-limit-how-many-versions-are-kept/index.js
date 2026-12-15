import Vue from 'vue';
import {
    RichTextEditorUIPlugin, IndexedDbVersionHistoryStorage, standardExtension, versionHistoryExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :versionHistorySettings="versionHistorySettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension, versionHistoryExtension],
            versionHistorySettings: {
                storage: new IndexedDbVersionHistoryStorage('my-app'),
                autoSnapshot: { debounceMs: 5000 },
                retention: { enable: true, maxCount: 50 }
            }
        };
    }
});
