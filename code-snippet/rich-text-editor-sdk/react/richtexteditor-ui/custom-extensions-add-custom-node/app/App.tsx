import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, editorDefineExtension, NodeContent
} from '@syncfusion/ej2-react-richtexteditor-ui';

const noteExtension = editorDefineExtension({
    name: 'note',
    priority: 10,
    nodes: () => [{ name: 'note', group: 'block', content: NodeContent.inline().zeroOrMore() }],
    domSpecs: () => ({ nodes: { note: { toDOM: () => ['div', { class: 'e-note' }, 0] } } })
});

function App() {
    return (
        <RichTextEditorUIComponent extensions={[basicExtension, noteExtension]} />
    );
}

export default App;
