import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

const toolbarSettings = {
    updatedToolbarStatus: (args) => {
        console.log(args.activeMarks, args.blockFormats, args.styles);
    }
};

function App() {
    return (
        <RichTextEditorUIComponent toolbarSettings={toolbarSettings} />
    );
}

export default App;
