import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, aiAssistExtension, AIAssistSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider, Connector } from '@syncfusion/ej2-interactive-chat';

const connectors: Connector[] = [
    {
        id: 'docs-search',
        name: 'Docs search',
        description: 'Searches the product documentation',
        tools: [{ id: 'search', description: 'Searches the documentation' }]
    }
];

const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    connectors: connectors,
    allowCustomConnectors: true
};

const toolbarSettings: ToolbarSettingsModel = { items: ['AIAssist'] };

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
