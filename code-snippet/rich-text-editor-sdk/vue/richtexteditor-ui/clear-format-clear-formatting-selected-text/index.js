import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, clearFormatExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, clearFormatExtension],
            toolbarSettings: { items: ['Bold', 'Italic', 'Underline', '|', 'ClearFormat'] }
        };
    }
});
