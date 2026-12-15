import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, fontFamilyExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :fontFamily="fontFamily"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, fontFamilyExtension],
            fontFamily: {
                width: '160px',
                items: [
                    { text: 'Default', value: 'Default' },
                    { text: 'Segoe UI', value: 'Segoe UI' },
                    { text: 'Roboto', value: 'Roboto' },
                    { text: 'Georgia', value: 'Georgia' }
                ]
            },
            toolbarSettings: { items: ['FontName'] }
        };
    }
});
