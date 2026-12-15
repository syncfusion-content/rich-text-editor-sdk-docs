import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = {
    items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', '|',
        'Formats', 'FontName', 'FontSize', '|', 'NumberFormatList', 'BulletFormatList', '|', 'Link', 'Image', 'Table']
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
