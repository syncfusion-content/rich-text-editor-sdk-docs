import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, findReplaceExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'FindReplace'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, findReplaceExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
