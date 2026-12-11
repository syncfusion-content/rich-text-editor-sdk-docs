var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension, ej.richtexteditorui.versionHistoryExtension],
    versionHistorySettings: {
        storage: new ej.richtexteditorui.IndexedDbVersionHistoryStorage('my-app'),
        documentId: 'article-42',
        user: { id: 'u1', name: 'Alex Morgan' }
    },
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'VersionHistory'] }
});
editor.appendTo('#editor');
