import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, trackChangesExtension, TrackChangesSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const isReviewer: boolean = false;

const trackChangesSettings: TrackChangesSettingsModel = {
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
