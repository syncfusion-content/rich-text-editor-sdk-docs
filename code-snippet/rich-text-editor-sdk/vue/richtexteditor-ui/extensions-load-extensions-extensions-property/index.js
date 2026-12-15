import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, tableExtension, imageExtension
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
            extensions: [basicExtension, tableExtension, imageExtension],
            toolbarSettings: {
                items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', '|', 'Formats', '|', 'Link', 'Image', 'Table']
            }
        };
    }
});
