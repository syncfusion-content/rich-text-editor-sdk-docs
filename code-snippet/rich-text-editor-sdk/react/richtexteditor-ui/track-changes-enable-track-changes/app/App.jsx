import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension, trackChangesExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const trackChangesSettings = {
    user: { id: 'u1', name: 'Alex Morgan', color: '#2563EB' }
};

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'TrackChanges'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension, trackChangesExtension]}
            trackChangesSettings={trackChangesSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
