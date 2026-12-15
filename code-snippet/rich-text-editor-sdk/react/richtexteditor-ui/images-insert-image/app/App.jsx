import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, imageExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'Image'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, imageExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
