import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui @selectionChanged="onSelectionChanged"></ejs-richtexteditor-ui>`,
    methods: {
        onSelectionChanged(args) {
            if (!args.empty) {
                console.log(`Selected: "${args.text}" (${args.from}-${args.to})`);
            }
        }
    }
});
