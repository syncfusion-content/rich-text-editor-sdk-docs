import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, aiAssistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const connectors = [
    {
        id: 'docs-search',
        name: 'Docs search',
        description: 'Searches the product documentation',
        tools: [{ id: 'search', description: 'Searches the documentation' }]
    }
];

const aiAssistSettings = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    connectors: connectors,
    allowCustomConnectors: true
};

const toolbarSettings = { items: ['AIAssist'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, aiAssistExtension]}
            aiAssistSettings={aiAssistSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
