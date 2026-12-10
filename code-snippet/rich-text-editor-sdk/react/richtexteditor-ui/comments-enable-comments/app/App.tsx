import * as React from 'react';
import {
    RichTextEditorUIComponent, standardExtension, commentsExtension, CommentSettingsModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const commentSettings: CommentSettingsModel = {
    user: { id: 'u1', name: 'Alex Morgan' },
    documentId: 'article-42'
};

const toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'AddComment', 'ViewComments'] };

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension, commentsExtension]}
            commentSettings={commentSettings}
            toolbarSettings={toolbarSettings}
        />
    );
}

export default App;
