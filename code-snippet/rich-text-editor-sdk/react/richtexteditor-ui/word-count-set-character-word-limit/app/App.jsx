import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, counterExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const counterSettings = {
    characters: { limit: 500, autoTrim: true },
    words: { limit: 100 }
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, counterExtension]}
            counterSettings={counterSettings}
        />
    );
}

export default App;
