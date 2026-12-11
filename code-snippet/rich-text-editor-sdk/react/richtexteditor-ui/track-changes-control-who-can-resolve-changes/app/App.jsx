import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension, trackChangesExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const isReviewer = false;

const trackChangesSettings = {
    user: { id: 'u1', name: 'Alex Morgan' },
    canResolve: (change, action) => action === 'accept' || isReviewer
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension, trackChangesExtension]}
            trackChangesSettings={trackChangesSettings}
        />
    );
}

export default App;
