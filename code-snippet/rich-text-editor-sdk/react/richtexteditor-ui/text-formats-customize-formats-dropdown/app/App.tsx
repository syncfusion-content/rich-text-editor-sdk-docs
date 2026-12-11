import * as React from 'react';
import {
    RichTextEditorUIComponent, FormatModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const format: FormatModel = {
    width: '140px',
    items: [
        { id: 'Paragraph', text: 'Body text', command: 'paragraph' },
        { id: 'Heading 1', text: 'Title', command: 'heading1' },
        { id: 'Heading 2', text: 'Section', command: 'heading2' }
    ]
};

const toolbarSettings: ToolbarSettingsModel = { items: ['Formats'] };

function App() {
    return (
        <RichTextEditorUIComponent format={format} toolbarSettings={toolbarSettings} />
    );
}

export default App;
