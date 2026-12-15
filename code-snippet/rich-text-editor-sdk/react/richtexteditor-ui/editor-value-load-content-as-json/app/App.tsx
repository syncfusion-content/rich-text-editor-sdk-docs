import * as React from 'react';
import { RichTextEditorUIComponent, EditorDocument } from '@syncfusion/ej2-react-richtexteditor-ui';

const content: EditorDocument = {
    type: 'document',
    schemaVersion: 1,
    attrs: {},
    marks: [],
    children: [
        { type: 'heading', attrs: { level: 2 }, children: [{ type: 'text', text: 'Release notes' }] },
        {
            type: 'paragraph',
            children: [
                { type: 'text', text: 'The editor stores content as a ' },
                { type: 'text', text: 'JSON document', marks: [{ type: 'bold' }] },
                { type: 'text', text: '.' }
            ]
        }
    ]
};

function App() {
    return (
        <RichTextEditorUIComponent valueFormat="json" value={content} />
    );
}

export default App;
