import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, tableExtension, RichTextEditorUIModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const tableSettings: RichTextEditorUIModel['tableSettings'] = { resize: false };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, tableExtension]}
            tableSettings={tableSettings}
        />
    );
}

export default App;
