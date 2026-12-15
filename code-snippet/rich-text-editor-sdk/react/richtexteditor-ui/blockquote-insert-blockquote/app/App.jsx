import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Formats', 'Quote'] };

function App() {
    return (
        <RichTextEditorUIComponent toolbarSettings={toolbarSettings} />
    );
}

export default App;
