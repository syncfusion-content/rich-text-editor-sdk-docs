import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, fullScreenExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const keyBindings = { 'full-screen': 'ctrl+shift+g' };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, fullScreenExtension]}
            keyBindings={keyBindings}
        />
    );
}

export default App;
