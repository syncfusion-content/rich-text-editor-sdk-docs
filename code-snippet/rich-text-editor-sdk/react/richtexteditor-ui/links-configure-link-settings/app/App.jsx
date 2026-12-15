import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

const linkSettings = {
    defaultTarget: '_self',
    linkOnPaste: false,
    allowedProtocols: ['https', 'mailto']
};

const toolbarSettings = { items: ['Link'] };

function App() {
    return (
        <RichTextEditorUIComponent linkSettings={linkSettings} toolbarSettings={toolbarSettings} />
    );
}

export default App;
