import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, tableExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const tableSettings = { resize: false };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, tableExtension]}
            tableSettings={tableSettings}
        />
    );
}

export default App;
