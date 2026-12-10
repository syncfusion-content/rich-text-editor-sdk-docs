import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, subscriptExtension, superscriptExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'Subscript', 'Superscript'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, subscriptExtension, superscriptExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
