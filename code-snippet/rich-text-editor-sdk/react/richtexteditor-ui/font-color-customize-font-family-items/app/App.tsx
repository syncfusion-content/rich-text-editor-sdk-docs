import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, fontFamilyExtension, RichTextEditorUIModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const fontFamily: RichTextEditorUIModel['fontFamily'] = {
    width: '160px',
    items: [
        { text: 'Default', value: 'Default' },
        { text: 'Segoe UI', value: 'Segoe UI' },
        { text: 'Roboto', value: 'Roboto' },
        { text: 'Georgia', value: 'Georgia' }
    ]
};

const toolbarSettings: ToolbarSettingsModel = { items: ['FontName'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, fontFamilyExtension]}
            fontFamily={fontFamily}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
