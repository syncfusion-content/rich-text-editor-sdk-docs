import Vue from 'vue';
import { RichTextEditorUIPlugin, standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

const userCanUpload = false;

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            @beforeDialogOpen="onBeforeDialogOpen">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension]
        };
    },
    methods: {
        onBeforeDialogOpen(args) {
            if (args.source === 'Image' && !userCanUpload) {
                args.cancel = true;
            }
        }
    }
});
