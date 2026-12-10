import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, printExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    const editorRef = React.useRef(null);

    const beforeCommandExecute = (args) => {
        if (args.command === 'print' && editorRef.current.getText().trim() === '') {
            args.cancel = true;
        }
    };

    return (
        <RichTextEditorUIComponent
            ref={editorRef}
            extensions={[basicExtension, printExtension]}
            beforeCommandExecute={beforeCommandExecute}
        />
    );
}

export default App;
