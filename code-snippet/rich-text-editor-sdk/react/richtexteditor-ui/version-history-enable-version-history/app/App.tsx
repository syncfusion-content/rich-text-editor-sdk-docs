import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, versionHistoryExtension, IndexedDbVersionHistoryStorage,
    VersionHistorySettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const versionHistorySettings: VersionHistorySettingsModel = {
    storage: new IndexedDbVersionHistoryStorage('my-app'),
    documentId: 'article-42',
    user: { id: 'u1', name: 'Alex Morgan' }
};

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'VersionHistory'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension, versionHistoryExtension]}
            versionHistorySettings={versionHistorySettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
