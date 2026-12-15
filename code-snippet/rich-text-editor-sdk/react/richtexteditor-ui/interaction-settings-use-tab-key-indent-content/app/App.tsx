import * as React from 'react';
import { RichTextEditorUIComponent, InteractionSettingsModel } from '@syncfusion/ej2-react-richtexteditor-ui';

const interactionSettings: InteractionSettingsModel = { enableTabKeyIndent: false };

function App() {
    return (
        <RichTextEditorUIComponent interactionSettings={interactionSettings} />
    );
}

export default App;
