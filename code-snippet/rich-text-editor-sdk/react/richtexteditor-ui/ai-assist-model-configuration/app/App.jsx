import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, aiAssistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const models = [
    { id: 'fast', name: 'Fast', description: 'Quick answers for short edits' },
    { id: 'large', name: 'Large', description: 'Detailed answers for long documents' }
];

const aiAssistSettings = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    models: models,
    selectedModel: 'fast'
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
