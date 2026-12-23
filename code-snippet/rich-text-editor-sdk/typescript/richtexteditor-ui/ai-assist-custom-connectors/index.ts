import { RichTextEditorUI, basicExtension, aiAssistExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { OpenAIProvider, Connector } from '@syncfusion/ej2-interactive-chat';

const connectors: Connector[] = [
    {
        id: 'docs-search',
        name: 'Docs search',
        description: 'Searches the product documentation',
        tools: [{ id: 'search', description: 'Searches the documentation' }]
    }
];

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, aiAssistExtension],
    aiAssistSettings: {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
        connectors: connectors,
        allowCustomConnectors: true
    },
    toolbarSettings: { items: ['AIAssist'] }
});
editor.appendTo('#editor');
