import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

function submitMessage() { }

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui @beforeKeyAction="onBeforeKeyAction"></ejs-richtexteditor-ui>`,
    methods: {
        onBeforeKeyAction(args) {
            if (args.key === 'Enter' && args.originalEvent.ctrlKey) {
                args.cancel = true;
                submitMessage();
            }
        }
    }
});
