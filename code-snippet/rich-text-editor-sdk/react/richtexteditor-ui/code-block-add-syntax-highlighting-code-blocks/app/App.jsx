import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, codeBlockExtension, codeBlockList } from '@syncfusion/ej2-react-richtexteditor-ui';

const codeBlockSettings = {
    languages: codeBlockList,
    languageChange: (args) => {
        console.log(`Code block changed from ${args.previousLanguage} to ${args.language}`);
    }
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, codeBlockExtension]}
            codeBlockSettings={codeBlockSettings}
        />
    );
}

export default App;
