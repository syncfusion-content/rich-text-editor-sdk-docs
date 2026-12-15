import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const formatPainterStateChange = (args) => {
    console.log(`Format painter: ${args.previousMode} -> ${args.mode}`);
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            formatPainterStateChange={formatPainterStateChange}
        />
    );
}

export default App;
