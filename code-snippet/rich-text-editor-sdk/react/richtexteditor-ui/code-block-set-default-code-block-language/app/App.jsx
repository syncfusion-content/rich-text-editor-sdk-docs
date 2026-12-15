import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, codeBlockExtension, codeBlockList } from '@syncfusion/ej2-react-richtexteditor-ui';

const codeBlockSettings = { defaultLanguage: 'typescript', languages: codeBlockList };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, codeBlockExtension]}
            codeBlockSettings={codeBlockSettings}
        />
    );
}

export default App;
