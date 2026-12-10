import * as React from 'react';
import { RichTextEditorUIComponent, ToolbarSettingsModel } from '@syncfusion/ej2-react-richtexteditor-ui';
import { L10n } from '@syncfusion/ej2-base';

L10n.load({
    'de-DE': {
        'richtexteditor-ui': {
            undo: 'Rückgängig',
            redo: 'Wiederholen',
            bold: 'Fett',
            italic: 'Kursiv',
            underline: 'Unterstrichen',
            strikethrough: 'Durchgestrichen'
        }
    }
});

const toolbarSettings: ToolbarSettingsModel = { items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough'] };

function App() {
    return (
        <RichTextEditorUIComponent locale="de-DE" toolbarSettings={toolbarSettings} />
    );
}

export default App;
