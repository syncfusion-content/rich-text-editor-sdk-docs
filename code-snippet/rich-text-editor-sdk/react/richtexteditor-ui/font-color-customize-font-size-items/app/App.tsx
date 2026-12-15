import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, fontSizeExtension, RichTextEditorUIModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const fontSize: RichTextEditorUIModel['fontSize'] = {
    width: '80px',
    items: [
        { text: 'Default', value: 'Default' },
        { text: '12', value: '12px' },
        { text: '16', value: '16px' },
        { text: '20', value: '20px' },
        { text: '32', value: '32px' }
    ]
};

const toolbarSettings: ToolbarSettingsModel = { items: ['FontSize'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, fontSizeExtension]}
            fontSize={fontSize}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
