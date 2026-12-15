import Vue from 'vue';
import { RichTextEditorUIPlugin, standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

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
            extensions: [standardExtension],
            toolbarSettings: {
                items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', '|',
                    'Formats', 'FontName', 'FontSize', '|', 'NumberFormatList', 'BulletFormatList', '|', 'Link', 'Image', 'Table']
            }
        };
    }
});
