var isReviewer = false;

var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension, ej.richtexteditorui.trackChangesExtension],
    trackChangesSettings: {
        user: { id: 'u1', name: 'Alex Morgan' },
        canResolve: function (change, action) { return action === 'accept' || isReviewer; }
    }
});
editor.appendTo('#editor');
