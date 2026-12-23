import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, aiAssistExtension, AIAssistSettingsModel,
    ToolbarSettingsModel, AIPromptSendEventArgs, AIResponseErrorEventArgs
} from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const aiAssistSettings: AIAssistSettingsModel = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
};

const toolbarSettings: ToolbarSettingsModel = { items: ['AIAssist'] };

function beforeAIPromptSend(args: AIPromptSendEventArgs): void {
    console.log('Prompt sent: ' + args.prompt);
}

function aiResponseError(args: AIResponseErrorEventArgs): void {
    console.log('Response failed for prompt: ' + args.prompt);
}

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, aiAssistExtension]}
            aiAssistSettings={aiAssistSettings}
            toolbarSettings={toolbarSettings}
            beforeAIPromptSend={beforeAIPromptSend}
            aiResponseError={aiResponseError}
        />
    );
}

export default App;
