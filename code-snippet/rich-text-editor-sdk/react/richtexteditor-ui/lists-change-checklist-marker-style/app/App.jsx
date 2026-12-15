import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, checklistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const listSettings = { checklistType: 'Circle' };

const toolbarSettings = { items: ['Checklist'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, checklistExtension]}
            listSettings={listSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
