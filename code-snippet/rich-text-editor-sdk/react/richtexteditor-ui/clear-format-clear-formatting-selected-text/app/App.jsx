import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, clearFormatExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Bold', 'Italic', 'Underline', '|', 'ClearFormat'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, clearFormatExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
