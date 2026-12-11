import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, clearFormatExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const clearFormatSettings = { clearInlineFormat: true, clearBlockFormat: true };

const toolbarSettings = { items: ['Formats', 'Bold', '|', 'ClearFormat'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, clearFormatExtension]}
            clearFormatSettings={clearFormatSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
