import * as React from 'react';
import { RichTextEditorUIComponent, RichTextEditorUIModel } from '@syncfusion/ej2-react-richtexteditor-ui';

const quickToolbarSettings: RichTextEditorUIModel['quickToolbarSettings'] = {
    text: ['Bold', 'Italic', 'Underline', '|', 'Formats', 'Link']
};

function App() {
    return (
        <RichTextEditorUIComponent quickToolbarSettings={quickToolbarSettings} />
    );
}

export default App;
