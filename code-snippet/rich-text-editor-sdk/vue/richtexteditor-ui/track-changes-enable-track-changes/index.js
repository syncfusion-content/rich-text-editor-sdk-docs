import Vue from 'vue';
import {
    RichTextEditorUIPlugin, standardExtension, trackChangesExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :trackChangesSettings="trackChangesSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension, trackChangesExtension],
            trackChangesSettings: {
                user: { id: 'u1', name: 'Alex Morgan', color: '#2563EB' }
            },
            toolbarSettings: { items: ['Bold', 'Italic', '|', 'TrackChanges'] }
        };
    }
});
