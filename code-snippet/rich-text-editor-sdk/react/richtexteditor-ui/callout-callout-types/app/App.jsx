import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, calloutExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['CalloutInfo', 'CalloutWarning', 'CalloutNote'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, calloutExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
