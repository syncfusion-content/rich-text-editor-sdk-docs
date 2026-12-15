import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, editorDefineExtension, NodeContent
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

const noteExtension = editorDefineExtension({
    name: 'note',
    priority: 10,
    nodes: () => [{ name: 'note', group: 'block', content: NodeContent.inline().zeroOrMore() }],
    domSpecs: () => ({ nodes: { note: { toDOM: () => ['div', { class: 'e-note' }, 0] } } })
});

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui :extensions="extensions"></ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, noteExtension]
        };
    }
});
