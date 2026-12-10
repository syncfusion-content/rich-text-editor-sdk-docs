import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, alignmentExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Formats', '|', 'Alignment'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, alignmentExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
