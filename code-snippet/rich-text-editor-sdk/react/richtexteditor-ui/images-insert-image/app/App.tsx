import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, imageExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'Image'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, imageExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
