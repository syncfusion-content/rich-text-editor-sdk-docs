import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = {
    items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
        'Formats', 'Alignment', 'NumberFormatList', 'BulletFormatList', '|',
        'Link', 'Image', 'Video', 'Table', 'CodeBlock', '|', 'FindReplace', 'SourceCode', 'FullScreen']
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
