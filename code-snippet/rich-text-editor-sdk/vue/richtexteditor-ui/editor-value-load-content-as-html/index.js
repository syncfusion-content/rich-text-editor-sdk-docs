import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui valueFormat="html" :value="value"></ejs-richtexteditor-ui>`,
    data() {
        return {
            value: '<h2>Release notes</h2><p>The editor stores content as <strong>HTML</strong>.</p>'
        };
    }
});
