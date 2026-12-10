import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, FileRemovingEventArgs
} from '@syncfusion/ej2-react-richtexteditor-ui';

const fileRemoving = (args: FileRemovingEventArgs) => {
    args.cancel = true;
};

function App() {
    return (
        <RichTextEditorUIComponent extensions={[standardExtension]} fileRemoving={fileRemoving} />
    );
}

export default App;
