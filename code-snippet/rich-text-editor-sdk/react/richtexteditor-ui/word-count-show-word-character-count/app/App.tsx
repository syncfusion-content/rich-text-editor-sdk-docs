import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, counterExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    return (
        <RichTextEditorUIComponent extensions={[basicExtension, counterExtension]} />
    );
}

export default App;
