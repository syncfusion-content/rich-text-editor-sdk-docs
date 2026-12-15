import * as React from 'react';
import { RichTextEditorUIComponent, ToolbarSettingsModel } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { enableFloating: true, floatingOffset: 64 };

function App() {
    return (
        <RichTextEditorUIComponent toolbarSettings={toolbarSettings} />
    );
}

export default App;
