import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, commentsExtension, CommentSettingsModel,
    SidebarSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const commentSettings: CommentSettingsModel = { user: { id: 'u1', name: 'Alex' } };

const sidebarSettings: SidebarSettingsModel = { position: 'Right', type: 'Auto', width: '320px' };

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'AddComment', 'ViewComments'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension, commentsExtension]}
            commentSettings={commentSettings}
            sidebarSettings={sidebarSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
