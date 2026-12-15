import * as React from 'react';
import { RichTextEditorUIComponent, basicExtension, fontFamilyExtension, fontSizeExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = { items: ['FontName', 'FontSize', '|', 'Bold', 'Italic'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, fontFamilyExtension, fontSizeExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
