import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, codeBlockExtension, codeBlockList, CodeBlockSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const codeBlockSettings: CodeBlockSettingsModel = { defaultLanguage: 'typescript', languages: codeBlockList };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, codeBlockExtension]}
            codeBlockSettings={codeBlockSettings}
        />
    );
}

export default App;
