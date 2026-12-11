import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, pasteCleanupExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const pasteCleanupSettings = { deniedTags: ['iframe', 'object', 'embed'], deniedAttrs: ['style'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, pasteCleanupExtension]}
            pasteCleanupSettings={pasteCleanupSettings}
        />
    );
}

export default App;
