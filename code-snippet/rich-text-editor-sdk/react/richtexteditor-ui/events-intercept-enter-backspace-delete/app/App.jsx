import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

function submitMessage() { }

const beforeKeyAction = (args) => {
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
