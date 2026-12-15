import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    return (
        <div>
            <RichTextEditorUIComponent id="editorA" />
            <br />
            <RichTextEditorUIComponent id="editorB" extensions={[basicExtension]} />
        </div>
    );
}

export default App;
