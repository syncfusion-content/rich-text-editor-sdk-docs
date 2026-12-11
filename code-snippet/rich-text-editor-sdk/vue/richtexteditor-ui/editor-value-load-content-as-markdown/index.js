import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, markdownExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            valueFormat="markdown"
            :value="value">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, markdownExtension],
            value: '## Release notes\n\nThe editor stores content as **Markdown**.'
        };
    }
});
