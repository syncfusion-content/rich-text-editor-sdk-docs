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
                models: [
                    { id: 'fast', name: 'Fast', description: 'Quick answers for short edits' },
                    { id: 'large', name: 'Large', description: 'Detailed answers for long documents' }
                ],
                selectedModel: 'fast'
            },
            toolbarSettings: { items: ['AIAssist'] }
        };
    }
});
