import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

const quickToolbarSettings = {
    text: ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Link']
};

function App() {
    return (
        <RichTextEditorUIComponent quickToolbarSettings={quickToolbarSettings} />
    );
}

export default App;
