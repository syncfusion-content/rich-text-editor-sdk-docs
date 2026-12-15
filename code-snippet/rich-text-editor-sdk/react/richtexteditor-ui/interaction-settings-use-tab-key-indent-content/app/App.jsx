import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

const interactionSettings = { enableTabKeyIndent: false };

function App() {
    return (
        <RichTextEditorUIComponent interactionSettings={interactionSettings} />
    );
}

export default App;
