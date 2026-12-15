import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, importExportExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            @beforeCommandExecute="onBeforeCommandExecute">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, importExportExtension]
        };
    },
    methods: {
        onBeforeCommandExecute(args) {
            if (args.command === 'exportHtml') {
                args.value.fileName = 'Article-' + new Date().toISOString().slice(0, 10) + '.html';
            }
        }
    }
});
