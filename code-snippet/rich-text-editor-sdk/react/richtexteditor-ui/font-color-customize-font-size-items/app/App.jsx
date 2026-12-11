import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, fontSizeExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const fontSize = {
    width: '80px',
    items: [
        { text: 'Default', value: 'Default' },
        { text: '12', value: '12px' },
        { text: '16', value: '16px' },
        { text: '20', value: '20px' },
        { text: '32', value: '32px' }
    ]
};

const toolbarSettings = { items: ['FontSize'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, fontSizeExtension]}
            fontSize={fontSize}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
