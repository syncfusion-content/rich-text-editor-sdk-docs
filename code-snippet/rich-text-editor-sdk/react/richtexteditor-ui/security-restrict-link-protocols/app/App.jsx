import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

const linkSettings = { allowedProtocols: ['https'] };

function App() {
    return (
        <RichTextEditorUIComponent linkSettings={linkSettings} />
    );
}

export default App;
