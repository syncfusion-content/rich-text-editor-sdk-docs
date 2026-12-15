var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension, ej.richtexteditorui.commentsExtension],
    commentSettings: {
        user: { id: 'u1', name: 'Alex Morgan' },
        commentChange: function (args) {
            console.log(args.action, args.threadId);
        }
    }
});
editor.appendTo('#editor');
