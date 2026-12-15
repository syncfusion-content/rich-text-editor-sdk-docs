import * as React from 'react';
import {
    RichTextEditorUIComponent, IndexedDbVersionHistoryStorage, standardExtension, versionHistoryExtension,
    VersionHistorySettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const versionHistorySettings: VersionHistorySettingsModel = {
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
