import * as React from 'react';
import { RichTextEditorUIComponent, RichTextEditorUIModel } from '@syncfusion/ej2-react-richtexteditor-ui';

const htmlAttributes: RichTextEditorUIModel['htmlAttributes'] = { title: 'Article editor', name: 'article' };

function App() {
    return (
        <RichTextEditorUIComponent htmlAttributes={htmlAttributes} />
    );
}

export default App;
