import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, counterExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const counterSettings = { words: { enable: false } };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, counterExtension]}
            counterSettings={counterSettings}
        />
    );
}

export default App;
