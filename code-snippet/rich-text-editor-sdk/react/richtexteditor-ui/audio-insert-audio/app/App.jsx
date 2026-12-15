import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, audioExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'Audio'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, audioExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
