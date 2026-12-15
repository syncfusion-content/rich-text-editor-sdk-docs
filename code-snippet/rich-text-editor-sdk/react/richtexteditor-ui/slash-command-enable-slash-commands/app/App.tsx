import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, slashCommandExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    return (
        <RichTextEditorUIComponent extensions={[basicExtension, slashCommandExtension]} />
    );
}

export default App;
