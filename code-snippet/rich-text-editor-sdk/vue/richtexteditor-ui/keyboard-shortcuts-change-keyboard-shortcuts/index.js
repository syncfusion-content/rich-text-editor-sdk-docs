import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui :keyBindings="keyBindings"></ejs-richtexteditor-ui>`,
    data() {
        return {
            keyBindings: {
                bold: 'alt+b',
                redo: 'ctrl+y',
                link: 'ctrl+shift+k'
            }
        };
    }
});
