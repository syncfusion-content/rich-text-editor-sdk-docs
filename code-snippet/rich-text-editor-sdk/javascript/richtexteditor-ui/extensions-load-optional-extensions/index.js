var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension, ej.richtexteditorui.commentsExtension],
    commentSettings: { user: { id: 'u1', name: 'Alex' } },
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'AddComment', 'ViewComments'] }
});
editor.appendTo('#editor');
