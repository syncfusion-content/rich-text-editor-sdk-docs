import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, resizeExtension, ResizeSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const resizeSettings: ResizeSettingsModel = { direction: 'both', minHeight: 200, maxHeight: 800, minWidth: 400, maxWidth: '100%' };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, resizeExtension]}
            resizeSettings={resizeSettings}
        />
    );
}

export default App;
