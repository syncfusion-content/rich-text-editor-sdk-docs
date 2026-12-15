import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, lineHeightExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'LineHeight'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, lineHeightExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
