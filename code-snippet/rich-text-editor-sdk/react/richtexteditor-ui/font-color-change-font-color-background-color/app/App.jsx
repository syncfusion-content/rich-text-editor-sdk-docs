import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, fontColorExtension, backgroundColorExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['FontColor', 'BackgroundColor'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, fontColorExtension, backgroundColorExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
