import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, imageExtension, ImageSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const imageSettings: ImageSettingsModel = {
    allowedTypes: ['.png', '.jpg'],
    maxFileSize: 5000000,
    saveFormat: 'Base64',
    display: 'break',
    dimension: { width: 600, height: 'auto', maxWidth: 800 }
};

const toolbarSettings: ToolbarSettingsModel = { items: ['Image'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, imageExtension]}
            imageSettings={imageSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
