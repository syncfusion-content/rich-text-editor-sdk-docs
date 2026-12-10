import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            valueFormat="html"
            :saveInterval="2000"
            @change="onChange">
        </ejs-richtexteditor-ui>`,
    methods: {
        onChange(args) {
            console.log(args.action, args.value);
        }
    }
});
