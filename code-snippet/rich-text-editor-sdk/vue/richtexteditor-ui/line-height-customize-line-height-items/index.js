import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, lineHeightExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :lineHeight="lineHeight"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, lineHeightExtension],
            lineHeight: {
                items: [
                    { text: 'Default', value: 'Default' },
                    { text: 'Single', value: '1' },
                    { text: 'Relaxed', value: '1.6' },
                    { text: 'Double', value: '2' }
                ]
            },
            toolbarSettings: { items: ['LineHeight'] }
        };
    }
});
