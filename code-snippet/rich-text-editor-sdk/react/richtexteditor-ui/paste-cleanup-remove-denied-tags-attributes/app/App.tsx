import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, pasteCleanupExtension, PasteCleanupSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const pasteCleanupSettings: PasteCleanupSettingsModel = {
    deniedTags: ['iframe', 'object', 'form'],
    deniedAttrs: ['class', 'id', 'title']
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, pasteCleanupExtension]}
            pasteCleanupSettings={pasteCleanupSettings}
        />
    );
}

export default App;
