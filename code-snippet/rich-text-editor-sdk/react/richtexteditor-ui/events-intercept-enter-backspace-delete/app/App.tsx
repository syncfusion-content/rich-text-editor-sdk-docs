import * as React from 'react';
import { RichTextEditorUIComponent, BeforeKeyActionEventArgs } from '@syncfusion/ej2-react-richtexteditor-ui';

function submitMessage(): void { /* send the content */ }

const beforeKeyAction = (args: BeforeKeyActionEventArgs) => {
    if (args.key === 'Enter' && args.originalEvent.ctrlKey) {
        args.cancel = true;
        submitMessage();
    }
};

function App() {
    return (
        <RichTextEditorUIComponent beforeKeyAction={beforeKeyAction} />
    );
}

export default App;
