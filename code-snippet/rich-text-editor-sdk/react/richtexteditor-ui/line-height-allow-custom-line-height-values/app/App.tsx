import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, lineHeightExtension, RichTextEditorUIModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const lineHeight: RichTextEditorUIModel['lineHeight'] = { supportAllValues: true };

const toolbarSettings: ToolbarSettingsModel = { items: ['LineHeight'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, lineHeightExtension]}
            lineHeight={lineHeight}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
