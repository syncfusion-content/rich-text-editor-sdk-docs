import * as React from 'react';
import {
    RichTextEditorUIComponent, ResizeStopEventArgs, basicExtension, resizeExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';

const resizeStop = (args: ResizeStopEventArgs) => {
    localStorage.setItem('editorHeight', String(args.height));
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, resizeExtension]}
            resizeStop={resizeStop}
        />
    );
}

export default App;
