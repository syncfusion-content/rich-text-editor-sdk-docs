import * as React from 'react';
import { RichTextEditorUIComponent, commentsExtension, standardExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const beforeSidebarOpen = (args) => {
    console.log(`Opening ${args.panelId} in ${args.mode} layout`);
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension, commentsExtension]}
            beforeSidebarOpen={beforeSidebarOpen}
        />
    );
}

export default App;
