import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, codeBlockExtension, codeBlockList,
    CodeBlockLanguageChangeEventArgs, CodeBlockSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const codeBlockSettings: CodeBlockSettingsModel = {
    languages: codeBlockList,
    languageChange: (args: CodeBlockLanguageChangeEventArgs) => {
        console.log(`Code block changed from ${args.previousLanguage} to ${args.language}`);
    }
};

const toolbarSettings: ToolbarSettingsModel= { items: ['CodeBlock'] }

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, codeBlockExtension]}
            codeBlockSettings={codeBlockSettings}
            toolbarSettings= {toolbarSettings}
        />
    );
}

export default App;
