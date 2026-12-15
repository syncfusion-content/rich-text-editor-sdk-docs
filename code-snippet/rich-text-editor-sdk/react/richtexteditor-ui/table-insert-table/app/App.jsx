import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, tableExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'Table'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, tableExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
