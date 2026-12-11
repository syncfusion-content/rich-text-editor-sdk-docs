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
                link: ['Open', 'Edit', 'Remove', '|',
                    { actionId: 'shareLink', tooltipText: 'Share link', prefixIcon: 'e-icons e-share' }]
            }
        };
    }
});
