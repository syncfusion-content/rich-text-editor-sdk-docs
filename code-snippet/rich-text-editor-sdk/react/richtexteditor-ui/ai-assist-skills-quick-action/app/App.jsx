import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, aiAssistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const skills = [
    {
        id: 'release-notes',
        name: 'Release notes',
        description: 'Turns a list of changes into release notes',
        instructions: 'Write release notes in short bullet points grouped by Added, Changed and Fixed.'
    }
];

const aiAssistSettings = {
    provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
    skills: skills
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
