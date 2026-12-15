import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, tableExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :tableSettings="tableSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, tableExtension],
            tableSettings: { resize: false }
        };
    }
});
