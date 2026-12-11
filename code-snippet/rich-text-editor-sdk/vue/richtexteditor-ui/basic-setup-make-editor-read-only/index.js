import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :readOnly="true"
            valueFormat="html"
            :value="value">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            value: '<p>This content cannot be edited.</p>'
        };
    }
});
