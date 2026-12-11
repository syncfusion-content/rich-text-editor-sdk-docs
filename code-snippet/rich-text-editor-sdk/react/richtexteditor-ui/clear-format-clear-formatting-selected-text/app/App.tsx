import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, clearFormatExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', 'Underline', '|', 'ClearFormat'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, clearFormatExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
