var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension, ej.richtexteditorui.trackChangesExtension],
    trackChangesSettings: {
        user: { id: 'u1', name: 'Alex Morgan', color: '#2563EB' }
    },
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'TrackChanges'] }
});
editor.appendTo('#editor');
