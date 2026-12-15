import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, resizeExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    return (
        <RichTextEditorUIComponent extensions={[basicExtension, resizeExtension]} />
    );
}

export default App;
