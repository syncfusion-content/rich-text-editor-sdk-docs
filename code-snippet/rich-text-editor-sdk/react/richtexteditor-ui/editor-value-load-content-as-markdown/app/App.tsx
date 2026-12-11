import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, markdownExtension
} from '@syncfusion/ej2-react-richtexteditor-ui';

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, markdownExtension]}
            valueFormat="markdown"
            value={'## Release notes\n\nThe editor stores content as **Markdown**.'}
        />
    );
}

export default App;
