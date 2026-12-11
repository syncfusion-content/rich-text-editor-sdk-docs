import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, importExportExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const beforeCommandExecute = (args) => {
    if (args.command === 'exportHtml') {
        args.value.fileName = 'Article-' + new Date().toISOString().slice(0, 10) + '.html';
    }
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, importExportExtension]}
            beforeCommandExecute={beforeCommandExecute}
        />
    );
}

export default App;
