import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, checklistExtension, RichTextEditorUIModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const listSettings: RichTextEditorUIModel['listSettings'] = { checklistType: 'Circle' };

const toolbarSettings: ToolbarSettingsModel = { items: ['Checklist'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, checklistExtension]}
            listSettings={listSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
