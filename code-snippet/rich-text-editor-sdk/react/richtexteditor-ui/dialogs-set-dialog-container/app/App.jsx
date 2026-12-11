import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const dialogSettings = { target: 'body', modalMode: 'Modal', zIndex: 2000 };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            dialogSettings={dialogSettings}
        />
    );
}

export default App;
