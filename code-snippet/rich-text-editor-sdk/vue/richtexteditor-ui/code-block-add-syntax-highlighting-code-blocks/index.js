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
            :codeBlockSettings="codeBlockSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, codeBlockExtension],
            codeBlockSettings: {
                languages: codeBlockList,
                languageChange: (args) => {
                    console.log(`Code block changed from ${args.previousLanguage} to ${args.language}`);
                }
            }
        };
    }
});
