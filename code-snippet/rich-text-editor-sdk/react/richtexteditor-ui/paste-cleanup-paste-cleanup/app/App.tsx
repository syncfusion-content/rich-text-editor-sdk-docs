import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, pasteCleanupExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    return (
        <RichTextEditorUIComponent extensions={[basicExtension, pasteCleanupExtension]} />
    );
}

export default App;
