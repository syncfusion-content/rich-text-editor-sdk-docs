import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, aiAssistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const aiAssistSettings = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    selectedModel: 'gpt-4o'
};

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'AIAssist', 'AIQuickActions'] };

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
