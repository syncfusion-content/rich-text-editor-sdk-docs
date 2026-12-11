import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, codeBlockExtension, codeBlockList, CodeBlockSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const codeBlockSettings: CodeBlockSettingsModel = { languages: codeBlockList };

const toolbarSettings: ToolbarSettingsModel = { items: ['Formats', '|', 'CodeBlock'] };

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
