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
            lineHeight: { supportAllValues: true },
            toolbarSettings: { items: ['LineHeight'] }
        };
    }
});
