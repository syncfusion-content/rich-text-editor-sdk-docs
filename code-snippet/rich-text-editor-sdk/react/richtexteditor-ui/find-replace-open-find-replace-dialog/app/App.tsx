import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, findReplaceExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'FindReplace'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, findReplaceExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
