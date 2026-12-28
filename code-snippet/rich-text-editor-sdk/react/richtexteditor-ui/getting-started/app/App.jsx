import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension } from '@syncfusion/ej2-react-richtexteditor-ui';
import './App.css';

function App() {
    return (
        <RichTextEditorUIComponent extensions={[basicExtension]} />
    );
}

export default App;
