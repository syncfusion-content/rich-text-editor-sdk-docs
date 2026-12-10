import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, SlashCommandSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const slashCommandSettings: SlashCommandSettingsModel = { popupWidth: '360px', popupHeight: 400 };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            slashCommandSettings={slashCommandSettings}
        />
    );
}

export default App;
