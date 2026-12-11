import { RichTextEditorUI, commentsExtension, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension, commentsExtension],
    commentSettings: {
        user: { id: 'u1', name: 'Alex Morgan' },
        commentChange: (args) => {
            console.log(args.action, args.threadId);
        }
    }
});
editor.appendTo('#editor');
