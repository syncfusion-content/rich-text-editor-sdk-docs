import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, printExtension, BeforeCommandExecuteEventArgs
} from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    const editorRef = React.useRef<RichTextEditorUIComponent>(null);

    const beforeCommandExecute = (args: BeforeCommandExecuteEventArgs) => {
        if (args.command === 'print' && editorRef.current!.getText().trim() === '') {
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
