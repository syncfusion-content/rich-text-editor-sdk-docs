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
            :toolbarSettings="toolbarSettings"
            @beforeAIPromptSend="onBeforeAIPromptSend"
            @aiResponseError="onAIResponseError">
        </ejs-richtexteditor-ui>`,
    data() {
        return {
            extensions: [basicExtension, aiAssistExtension],
            aiAssistSettings: {
                provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
            },
            toolbarSettings: { items: ['AIAssist'] }
        };
    },
    methods: {
        onBeforeAIPromptSend(args) {
            console.log('Prompt sent: ' + args.prompt);
        },
        onAIResponseError(args) {
            console.log('Response failed for prompt: ' + args.prompt);
        }
    }
});
