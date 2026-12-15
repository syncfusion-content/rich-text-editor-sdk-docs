import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const userCanUpload = false;

const beforeDialogOpen = (args) => {
    if (args.source === 'Image' && !userCanUpload) {
        args.cancel = true;
    }
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            beforeDialogOpen={beforeDialogOpen}
        />
    );
}

export default App;
