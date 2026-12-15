import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const slashCommandSettings = {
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
