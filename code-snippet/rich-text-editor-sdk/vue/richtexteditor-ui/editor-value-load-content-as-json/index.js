import Vue from 'vue';
import { RichTextEditorUIPlugin, EditorDocument } from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

const content = {
    type: 'document',
    schemaVersion: 1,
    attrs: {},
    marks: [],
    children: [
        { type: 'heading', attrs: { level: 2 }, children: [{ type: 'text', text: 'Release notes' }] },
        {
            type: 'paragraph',
            children: [
                { type: 'text', text: 'The editor stores content as a ' },
                { type: 'text', text: 'JSON document', marks: [{ type: 'bold' }] },
                { type: 'text', text: '.' }
            ]
        }
    ]
};

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui valueFormat="json" :value="value"></ejs-richtexteditor-ui>`,
    data() {
        return {
            value: content
        };
    }
});
