import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, lineHeightExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'LineHeight'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, lineHeightExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
