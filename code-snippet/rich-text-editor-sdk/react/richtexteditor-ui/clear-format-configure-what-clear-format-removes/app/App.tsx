import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, clearFormatExtension, ClearFormatSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const clearFormatSettings: ClearFormatSettingsModel = { clearInlineFormat: true, clearBlockFormat: true };

const toolbarSettings: ToolbarSettingsModel = { items: ['Formats', 'Bold', '|', 'ClearFormat'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, clearFormatExtension]}
            clearFormatSettings={clearFormatSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
