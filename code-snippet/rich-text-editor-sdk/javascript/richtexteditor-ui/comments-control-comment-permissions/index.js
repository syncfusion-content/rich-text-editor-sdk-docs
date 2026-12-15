var currentUser = { id: 'u1', name: 'Alex Morgan' };

var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension, ej.richtexteditorui.commentsExtension],
    commentSettings: {
        user: currentUser,
        canPerform: function (action, actor) { return action === 'create' || actor.id === currentUser.id; }
    }
});
editor.appendTo('#editor');
