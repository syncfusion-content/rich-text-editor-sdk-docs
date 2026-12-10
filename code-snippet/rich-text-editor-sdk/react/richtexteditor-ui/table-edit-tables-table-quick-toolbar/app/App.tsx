import * as React from 'react';
import {
    RichTextEditorUIComponent, basicExtension, tableExtension, RichTextEditorUIModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const quickToolbarSettings: RichTextEditorUIModel['quickToolbarSettings'] = {
    table: ['Row', 'Column', '|', 'MergeCells', 'CellBackgroundColor', 'Align', 'VerticalAlign', '|',
        'CellProperties', 'TableProperties', 'Styles', '|', 'Remove']
};

const toolbarSettings: ToolbarSettingsModel = { items: ['Table'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[basicExtension, tableExtension]}
            quickToolbarSettings={quickToolbarSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
