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
            :clearFormatSettings="clearFormatSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, clearFormatExtension],
            clearFormatSettings: { clearInlineFormat: true, clearBlockFormat: true },
            toolbarSettings: { items: ['Formats', 'Bold', '|', 'ClearFormat'] }
        };
    }
});
