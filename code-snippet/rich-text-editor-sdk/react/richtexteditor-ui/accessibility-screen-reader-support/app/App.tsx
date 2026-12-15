import * as React from 'react';
import { RichTextEditorUIComponent, RichTextEditorUIModel } from '@syncfusion/ej2-react-richtexteditor-ui';

const htmlAttributes: RichTextEditorUIModel['htmlAttributes'] = { 'aria-label': 'Article body' };

function App() {
    return (
        <RichTextEditorUIComponent htmlAttributes={htmlAttributes} />
    );
}

export default App;
