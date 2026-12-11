import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, toUpperCaseExtension, toLowerCaseExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['UpperCase', 'LowerCase'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, toUpperCaseExtension, toLowerCaseExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
