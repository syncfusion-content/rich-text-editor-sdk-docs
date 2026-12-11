import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, DialogSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const dialogSettings: DialogSettingsModel = { target: 'body', modalMode: 'Modal', zIndex: 2000 };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            dialogSettings={dialogSettings}
        />
    );
}

export default App;
