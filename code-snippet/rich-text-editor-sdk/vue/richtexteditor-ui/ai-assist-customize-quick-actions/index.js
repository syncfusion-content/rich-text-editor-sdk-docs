import Vue from 'vue';
import {
    RichTextEditorUIPlugin, basicExtension, aiAssistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

Vue.use(RichTextEditorUIPlugin);

new Vue({
    el: '#app',
    template: `
        <ejs-richtexteditor-ui
            :extensions="extensions"
            :aiAssistSettings="aiAssistSettings"
            :toolbarSettings="toolbarSettings">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, aiAssistExtension],
            aiAssistSettings: {
                provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
                quickActions: [
                    { id: 'fix', text: 'Fix grammar', prompt: 'Fix the grammar and spelling of the text', context: 'Selection' },
                    { id: 'formal', text: 'Make formal', prompt: 'Rewrite the text in a formal tone', context: 'Selection' },
                    { id: 'summary', text: 'Summarize document', prompt: 'Summarize the document in three bullet points', context: 'Document' }
                ]
            },
            toolbarSettings: { items: ['AIQuickActions'] }
        };
    }
});
