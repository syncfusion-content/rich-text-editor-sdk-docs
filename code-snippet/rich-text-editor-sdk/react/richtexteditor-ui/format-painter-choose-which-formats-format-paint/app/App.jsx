import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const formatPainterSettings = {
    exclude: { blocks: ['*'], attributes: { textStyle: ['fontSize'] } }
};

const toolbarSettings = { items: ['FormatPainter'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            formatPainterSettings={formatPainterSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
