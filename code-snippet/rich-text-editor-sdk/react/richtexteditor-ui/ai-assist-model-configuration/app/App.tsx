import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, aiAssistExtension, AIAssistSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider, ModelInfo } from '@syncfusion/ej2-interactive-chat';

const models: ModelInfo[] = [
    { id: 'fast', name: 'Fast', description: 'Quick answers for short edits' },
    { id: 'large', name: 'Large', description: 'Detailed answers for long documents' }
];

const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    models: models,
    selectedModel: 'fast'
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
