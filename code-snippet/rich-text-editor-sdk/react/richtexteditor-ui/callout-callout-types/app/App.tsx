import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, calloutExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['CalloutInfo', 'CalloutWarning', 'CalloutNote'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, calloutExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
