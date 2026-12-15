import Vue from 'vue';
import { RichTextEditorUIPlugin } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :format="format"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            format: {
                width: '140px',
                items: [
                    { id: 'Paragraph', text: 'Body text', command: 'paragraph' },
                    { id: 'Heading 1', text: 'Title', command: 'heading1' },
                    { id: 'Heading 2', text: 'Section', command: 'heading2' }
                ]
            },
            toolbarSettings: { items: ['Formats'] }
        };
    }
});
