import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, findReplaceExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const keyBindings = { find: 'ctrl+shift+f', replace: 'ctrl+shift+h' };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, findReplaceExtension]}
            keyBindings={keyBindings}
        />
    );
}

export default App;
