import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, fontSizeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :fontSize="fontSize"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, fontSizeExtension],
            fontSize: {
                width: '80px',
                items: [
                    { text: 'Default', value: 'Default' },
                    { text: '12', value: '12px' },
                    { text: '16', value: '16px' },
                    { text: '20', value: '20px' },
                    { text: '32', value: '32px' }
                ]
            },
            toolbarSettings: { items: ['FontSize'] }
        };
    }
});
