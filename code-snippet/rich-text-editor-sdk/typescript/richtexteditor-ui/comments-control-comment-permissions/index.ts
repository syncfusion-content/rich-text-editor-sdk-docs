import { RichTextEditorUI, commentsExtension, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const currentUser = { id: 'u1', name: 'Alex Morgan' };

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension, commentsExtension],
    commentSettings: {
        user: currentUser,
        canPerform: (action, actor) => action === 'create' || actor.id === currentUser.id
    }
});
editor.appendTo('#editor');
