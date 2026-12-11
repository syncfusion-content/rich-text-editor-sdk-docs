import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, BeforeDialogOpenEventArgs
} from '@syncfusion/ej2-react-richtexteditor-ui';

const userCanUpload: boolean = false;

const beforeDialogOpen = (args: BeforeDialogOpenEventArgs) => {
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
