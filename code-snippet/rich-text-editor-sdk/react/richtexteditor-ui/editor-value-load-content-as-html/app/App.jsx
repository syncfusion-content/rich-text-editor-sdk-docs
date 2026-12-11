import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    return (
        <RichTextEditorUIComponent
            valueFormat="html"
            value="<h2>Release notes</h2><p>The editor stores content as <strong>HTML</strong>.</p>"
        />
    );
}

export default App;
