import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, checklistExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['NumberFormatList', 'BulletFormatList', 'Checklist'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, checklistExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
