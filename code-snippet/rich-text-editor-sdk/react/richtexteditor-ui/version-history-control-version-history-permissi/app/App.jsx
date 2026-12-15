import * as React from 'react';
import { RichTextEditorUIComponent, IndexedDbVersionHistoryStorage, standardExtension, versionHistoryExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const versionHistorySettings = {
    storage: new IndexedDbVersionHistoryStorage('my-app'),
    canPerform: (action) => action !== 'delete'
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension, versionHistoryExtension]}
            versionHistorySettings={versionHistorySettings}
        />
    );
}

export default App;
