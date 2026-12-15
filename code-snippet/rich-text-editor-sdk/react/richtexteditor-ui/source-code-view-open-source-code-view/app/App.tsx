import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, sourceCodeExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'SourceCode'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, sourceCodeExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
