import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    return (
        <RichTextEditorUIComponent
            readOnly={true}
            valueFormat="html"
            value="<p>This content cannot be edited.</p>"
        />
    );
}

export default App;
