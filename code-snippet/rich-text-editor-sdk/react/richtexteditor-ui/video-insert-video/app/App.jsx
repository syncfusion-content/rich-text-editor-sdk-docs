import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, videoExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'Video'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, videoExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
