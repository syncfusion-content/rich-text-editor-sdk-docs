import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, audioExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'Audio'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, audioExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
