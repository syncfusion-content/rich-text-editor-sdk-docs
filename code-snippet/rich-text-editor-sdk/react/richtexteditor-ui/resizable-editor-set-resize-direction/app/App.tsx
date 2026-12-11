import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, resizeExtension, ResizeSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const resizeSettings: ResizeSettingsModel = { direction: 'both' };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, resizeExtension]}
            resizeSettings={resizeSettings}
        />
    );
}

export default App;
