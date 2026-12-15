import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, indentOutdentExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['Indent', 'Outdent'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, indentOutdentExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
