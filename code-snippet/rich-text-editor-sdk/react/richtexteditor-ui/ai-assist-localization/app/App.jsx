import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, aiAssistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';
import { L10n } from '@syncfusion/ej2-base';

L10n.load({
    'en-US': {
        'richtexteditor-ui': {
            'aiAssist': 'Ask our assistant',
            'aiPromptPlaceholder': 'Ask about this article'
        }
    }
});

const aiAssistSettings = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
};

const toolbarSettings = { items: ['AIAssist'] };

function App() {
    return (
        <RichTextEditorUIComponent
            locale="en-US"
            extensions={[basicExtension, aiAssistExtension]}
            aiAssistSettings={aiAssistSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
