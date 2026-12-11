import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, FormatPainterSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const formatPainterSettings: FormatPainterSettingsModel = {
    exclude: { blocks: ['*'], attributes: { textStyle: ['fontSize'] } }
};

const toolbarSettings: ToolbarSettingsModel = { items: ['FormatPainter'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            formatPainterSettings={formatPainterSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
