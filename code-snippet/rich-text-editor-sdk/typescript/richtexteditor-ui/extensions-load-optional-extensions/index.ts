import { RichTextEditorUI, standardExtension, commentsExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension, commentsExtension],
    commentSettings: { user: { id: 'u1', name: 'Alex' } },
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'AddComment', 'ViewComments'] }
});
editor.appendTo('#editor');
