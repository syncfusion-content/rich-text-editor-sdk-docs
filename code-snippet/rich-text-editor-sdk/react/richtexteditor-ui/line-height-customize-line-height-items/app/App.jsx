import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, lineHeightExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const lineHeight = {
    items: [
        { text: 'Default', value: 'Default' },
        { text: 'Single', value: '1' },
        { text: 'Relaxed', value: '1.6' },
        { text: 'Double', value: '2' }
    ]
};

const toolbarSettings = { items: ['LineHeight'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, lineHeightExtension]}
            lineHeight={lineHeight}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
