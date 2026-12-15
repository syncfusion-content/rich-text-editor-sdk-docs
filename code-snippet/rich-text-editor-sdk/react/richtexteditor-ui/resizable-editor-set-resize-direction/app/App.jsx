import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, resizeExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const resizeSettings = { direction: 'both' };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, resizeExtension]}
            resizeSettings={resizeSettings}
        />
    );
}

export default App;
