import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', 'FontColor', '|', 'FormatPainter'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
