import * as React from 'react';
import {
    RichTextEditorUIComponent, commentsExtension, standardExtension, CommentSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const currentUser = { id: 'u1', name: 'Alex Morgan' };

const commentSettings: CommentSettingsModel = {
    user: currentUser,
    canPerform: (action, actor) => action === 'create' || actor.id === currentUser.id
};

function App() {
    return (
        <RichTextEditorUIComponent
            extensions={[standardExtension, commentsExtension]}
            commentSettings={commentSettings}
        />
    );
}

export default App;
