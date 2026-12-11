import * as React from 'react';
import { RichTextEditorUIComponent, RichTextEditorUIModel } from '@syncfusion/ej2-react-richtexteditor-ui';

const keyBindings: RichTextEditorUIModel['keyBindings'] = {
    bold: 'alt+b',
    redo: 'ctrl+y',
    link: 'ctrl+shift+k'
};

function App() {
    return (
        <RichTextEditorUIComponent keyBindings={keyBindings} />
    );
}

export default App;
