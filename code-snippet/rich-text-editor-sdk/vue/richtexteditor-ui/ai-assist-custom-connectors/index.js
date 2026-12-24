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
                connectors: [
                    {
                        id: 'docs-search',
                        name: 'Docs search',
                        description: 'Searches the product documentation',
                        tools: [{ id: 'search', description: 'Searches the documentation' }]
                    }
                ],
                allowCustomConnectors: true
            },
            toolbarSettings: { items: ['AIAssist'] }
        };
    }
});
