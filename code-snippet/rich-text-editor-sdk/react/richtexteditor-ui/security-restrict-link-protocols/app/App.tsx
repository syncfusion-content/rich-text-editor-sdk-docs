import * as React from 'react';
import { RichTextEditorUIComponent, LinkSettingsModel } from '@syncfusion/ej2-react-richtexteditor-ui';

const linkSettings: LinkSettingsModel = { allowedProtocols: ['https'] };

function App() {
    return (
        <RichTextEditorUIComponent linkSettings={linkSettings} />
    );
}

export default App;
