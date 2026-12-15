import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, codeBlockExtension, CodeBlockSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const codeBlockSettings: CodeBlockSettingsModel = {
    languages: [
        { language: 'plaintext', label: 'Plain text' },
        { language: 'typescript', label: 'TypeScript' },
        { language: 'json', label: 'JSON' }
    ]
};

const toolbarSettings: ToolbarSettingsModel = { items: ['CodeBlock'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, codeBlockExtension]}
            codeBlockSettings={codeBlockSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
