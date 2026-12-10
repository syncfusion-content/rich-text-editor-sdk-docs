import * as React from 'react';
import {
    RichTextEditorUIComponent, LinkSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const linkSettings: LinkSettingsModel = {
    defaultTarget: '_self',
    linkOnPaste: false,
    allowedProtocols: ['https', 'mailto']
};

const toolbarSettings: ToolbarSettingsModel = { items: ['Link'] };

function App() {
    return (
        <RichTextEditorUIComponent linkSettings={linkSettings} toolbarSettings={toolbarSettings} />
    );
}

export default App;
