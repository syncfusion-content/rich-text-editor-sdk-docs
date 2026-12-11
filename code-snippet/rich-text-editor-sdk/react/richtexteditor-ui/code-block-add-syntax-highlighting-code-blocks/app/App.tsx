import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, codeBlockExtension, codeBlockList,
    CodeBlockLanguageChangeEventArgs, CodeBlockSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const codeBlockSettings: CodeBlockSettingsModel = {
    languages: codeBlockList,
    languageChange: (args: CodeBlockLanguageChangeEventArgs) => {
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
