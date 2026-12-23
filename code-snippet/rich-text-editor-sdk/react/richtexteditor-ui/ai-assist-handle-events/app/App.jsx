import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, aiAssistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const aiAssistSettings = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
};

const toolbarSettings = { items: ['AIAssist'] };

function beforeAIPromptSend(args) {
    console.log('Prompt sent: ' + args.prompt);
}

function aiResponseError(args) {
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
