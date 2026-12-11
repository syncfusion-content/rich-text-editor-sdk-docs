import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, collapsibleExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Formats', '|', 'Collapsible'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, collapsibleExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
