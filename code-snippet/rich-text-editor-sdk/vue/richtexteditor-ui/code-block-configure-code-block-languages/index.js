import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, codeBlockExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :codeBlockSettings="codeBlockSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, codeBlockExtension],
            codeBlockSettings: {
                languages: [
                    { language: 'plaintext', label: 'Plain text' },
                    { language: 'typescript', label: 'TypeScript' },
                    { language: 'json', label: 'JSON' }
                ]
            },
            toolbarSettings: { items: ['CodeBlock'] }
        };
    }
});
