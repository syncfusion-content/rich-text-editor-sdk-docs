import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, lineHeightExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const lineHeight = { supportAllValues: true };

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
