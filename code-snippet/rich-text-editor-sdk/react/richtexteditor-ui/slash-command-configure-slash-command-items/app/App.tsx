import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, SlashCommandSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const slashCommandSettings: SlashCommandSettingsModel = {
    items: ['Paragraph', 'Heading 1', 'Heading 2', 'BulletList', 'NumberedList', 'Table', 'Image']
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension]}
            slashCommandSettings={slashCommandSettings}
        />
    );
}

export default App;
