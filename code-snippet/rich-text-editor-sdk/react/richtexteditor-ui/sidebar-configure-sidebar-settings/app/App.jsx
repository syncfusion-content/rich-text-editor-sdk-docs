import * as React from 'react';
import { RichTextEditorUIComponent, standardExtension, commentsExtension } from '@syncfusion/ej2-react-richtexteditor-ui';

const commentSettings = { user: { id: 'u1', name: 'Alex' } };

const sidebarSettings = { position: 'Right', type: 'Auto', width: '320px' };

const toolbarSettings = { items: ['Bold', 'Italic', '|', 'AddComment', 'ViewComments'] };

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
