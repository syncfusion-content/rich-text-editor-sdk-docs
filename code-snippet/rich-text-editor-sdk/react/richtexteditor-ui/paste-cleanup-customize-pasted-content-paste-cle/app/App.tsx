import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, pasteCleanupExtension, PasteCleanupArgs
} from '@syncfusion/ej2-react-richtexteditor-ui';

const afterPasteCleanup = (args: PasteCleanupArgs) => {
    console.log(`Pasted from ${args.pasteSource}`);
    args.value = args.value.replace(/Confidential/g, '');
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, pasteCleanupExtension]}
            afterPasteCleanup={afterPasteCleanup}
        />
    );
}

export default App;
