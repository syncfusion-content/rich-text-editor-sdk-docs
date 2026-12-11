import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, printExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'Print'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, printExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
