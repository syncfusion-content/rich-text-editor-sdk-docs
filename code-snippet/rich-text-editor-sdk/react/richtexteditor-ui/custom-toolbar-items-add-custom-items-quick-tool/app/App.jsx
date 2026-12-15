import * as React from 'react';
import { RichTextEditorUIComponent } from '@syncfusion/ej2-react-richtexteditor-ui';

const quickToolbarSettings = {
    link: ['Open', 'Edit', 'Remove', '|',
        { actionId: 'shareLink', tooltipText: 'Share link', prefixIcon: 'e-icons e-share' }]
};

function App() {
    return (
        <RichTextEditorUIComponent quickToolbarSettings={quickToolbarSettings} />
    );
}

export default App;
