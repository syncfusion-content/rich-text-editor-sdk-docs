import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['NumberFormatList', 'BulletFormatList'] };

function App() {
    return (
        <RichTextEditorUIComponent toolbarSettings={toolbarSettings} />
    );
}

export default App;
