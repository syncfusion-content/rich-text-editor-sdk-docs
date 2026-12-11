import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, imageExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const imageSettings = {
    allowedTypes: ['.png', '.jpg'],
    maxFileSize: 5000000,
    saveFormat: 'Base64',
    display: 'break',
    dimension: { width: 600, height: 'auto', maxWidth: 800 }
};

const toolbarSettings = { items: ['Image'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, imageExtension]}
            imageSettings={imageSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
