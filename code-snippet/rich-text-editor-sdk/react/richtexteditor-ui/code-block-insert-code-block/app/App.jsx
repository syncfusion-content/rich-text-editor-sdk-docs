import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, codeBlockExtension, codeBlockList } from '@syncfusion/ej2-react-richtexteditor-ui';

const codeBlockSettings = { languages: codeBlockList };

const toolbarSettings = { items: ['Formats', '|', 'CodeBlock'] };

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
