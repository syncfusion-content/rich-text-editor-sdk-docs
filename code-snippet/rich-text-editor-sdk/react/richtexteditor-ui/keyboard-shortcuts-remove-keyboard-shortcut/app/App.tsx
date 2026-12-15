import * as React from 'react';
import { RichTextEditorUIComponent, RichTextEditorUIModel } from '@syncfusion/ej2-react-richtexteditor-ui';

const keyBindings: RichTextEditorUIModel['keyBindings'] = { strikethrough: '' };

function App() {
    return (
        <RichTextEditorUIComponent keyBindings={keyBindings} />
    );
}

export default App;
