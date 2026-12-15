import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, fontColorExtension, backgroundColorExtension,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings: ToolbarSettingsModel = { items: ['FontColor', 'BackgroundColor'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, fontColorExtension, backgroundColorExtension]}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
