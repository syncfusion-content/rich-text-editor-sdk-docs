import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui :toolbarSettings="toolbarSettings"></ejs-richtexteditor-ui>`,
    data() {
        return {
            toolbarSettings: { items: ['Formats', '|', 'Heading 1', 'Heading 2', 'Paragraph'] }
        };
    }
});
