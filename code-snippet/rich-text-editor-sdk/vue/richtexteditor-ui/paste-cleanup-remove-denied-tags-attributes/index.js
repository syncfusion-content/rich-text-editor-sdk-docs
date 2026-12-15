import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, pasteCleanupExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :pasteCleanupSettings="pasteCleanupSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, pasteCleanupExtension],
            pasteCleanupSettings: {
                deniedTags: ['iframe', 'object', 'form'],
                deniedAttrs: ['class', 'id', 'title']
            }
        };
    }
});
