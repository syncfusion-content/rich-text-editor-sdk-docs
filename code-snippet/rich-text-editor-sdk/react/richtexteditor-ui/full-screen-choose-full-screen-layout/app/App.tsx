import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, fullScreenExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'FullScreen'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, fullScreenExtension]}
            fullScreenMode="document"
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
