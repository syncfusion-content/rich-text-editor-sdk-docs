import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, aiAssistExtension, AIAssistSettingsModel,
    ToolbarSettingsModel, AIQuickAction
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const quickActions: AIQuickAction[] = [
    { id: 'fix', text: 'Fix grammar', prompt: 'Fix the grammar and spelling of the text', context: 'Selection' },
    { id: 'formal', text: 'Make formal', prompt: 'Rewrite the text in a formal tone', context: 'Selection' },
    { id: 'summary', text: 'Summarize document', prompt: 'Summarize the document in three bullet points', context: 'Document' }
];

const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    quickActions: quickActions
};

const toolbarSettings: ToolbarSettingsModel = { items: ['AIQuickActions'] };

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
