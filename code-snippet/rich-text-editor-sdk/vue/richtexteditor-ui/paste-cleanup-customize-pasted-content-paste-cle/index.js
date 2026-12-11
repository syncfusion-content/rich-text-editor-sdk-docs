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
            @afterPasteCleanup="onAfterPasteCleanup">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, pasteCleanupExtension]
        };
    },
    methods: {
        onAfterPasteCleanup(args) {
            console.log(`Pasted from ${args.pasteSource}`);
            args.value = args.value.replace(/Confidential/g, '');
        }
    }
});
