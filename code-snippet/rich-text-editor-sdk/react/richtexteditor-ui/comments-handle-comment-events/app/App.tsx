import * as React from 'react';
import {
    RichTextEditorUIComponent, commentsExtension, standardExtension, CommentSettingsModel
} from '@syncfusion/ej2-react-richtexteditor-ui';

const commentSettings: CommentSettingsModel = {
    user: { id: 'u1', name: 'Alex Morgan' },
    commentChange: (args) => {
        console.log(args.action, args.threadId);
    }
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
