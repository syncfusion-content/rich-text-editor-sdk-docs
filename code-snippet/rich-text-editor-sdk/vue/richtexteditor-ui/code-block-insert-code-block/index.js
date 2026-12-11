import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, codeBlockExtension, codeBlockList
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
            codeBlockSettings: { languages: codeBlockList },
            toolbarSettings: { items: ['Formats', '|', 'CodeBlock'] }
        };
    }
});
