import * as React from 'react';
import {
    RichTextEditorUIComponent, RichTextEditorUIModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const listSettings: RichTextEditorUIModel['listSettings'] = {
    numberFormatListItems: [
        { id: 'NumberDecimal', text: '1, 2, 3', command: 'setListStyle', listType: 'decimal' },
        { id: 'NumberUpperRoman', text: 'I, II, III', command: 'setListStyle', listType: 'upper-roman' }
    ],
    bulletFormatListItems: [
        { id: 'BulletDisc', text: 'Disc', command: 'setListStyle', listType: 'disc' },
        { id: 'BulletSquare', text: 'Square', command: 'setListStyle', listType: 'square' }
    ]
};

const toolbarSettings: ToolbarSettingsModel = { items: ['NumberFormatList', 'BulletFormatList'] };

function App() {
    return (
        <RichTextEditorUIComponent listSettings={listSettings} toolbarSettings={toolbarSettings} />
    );
}

export default App;
