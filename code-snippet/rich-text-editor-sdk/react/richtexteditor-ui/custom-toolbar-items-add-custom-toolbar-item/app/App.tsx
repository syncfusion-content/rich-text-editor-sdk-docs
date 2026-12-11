import * as React from 'react';
import { RichTextEditorUIComponent, ToolbarSettingsModel } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = {
    items: ['Bold', 'Italic', '|',
        { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
    ]
};

function App() {
    return (
        <RichTextEditorUIComponent toolbarSettings={toolbarSettings} />
    );
}

export default App;
