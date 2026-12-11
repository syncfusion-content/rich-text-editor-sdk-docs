import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui :quickToolbarSettings="quickToolbarSettings"></ejs-richtexteditor-ui>`,
    data() {
        return {
            quickToolbarSettings: {
                text: ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Link']
            }
        };
    }
});
