import Vue from 'vue';
import { RichTextEditorUIPlugin, standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :slashCommandSettings="slashCommandSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [standardExtension],
            slashCommandSettings: {
                items: ['Paragraph', 'Heading 1', 'Heading 2', 'BulletList', 'NumberedList', 'Table', 'Image']
            }
        };
    }
});
