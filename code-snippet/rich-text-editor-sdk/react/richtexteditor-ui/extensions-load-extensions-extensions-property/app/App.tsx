import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, tableExtension, imageExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = {
    items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', '|', 'Formats', '|', 'Link', 'Image', 'Table']
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, tableExtension, imageExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
