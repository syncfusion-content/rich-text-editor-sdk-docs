import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

const keyBindings = { redo: 'ctrl+y' };

function App() {
    return (
        <RichTextEditorUIComponent keyBindings={keyBindings} />
    );
}

export default App;
