var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension, ej.richtexteditorui.versionHistoryExtension],
    versionHistorySettings: {
        storage: new ej.richtexteditorui.IndexedDbVersionHistoryStorage('my-app'),
        canPerform: function (action) { return action !== 'delete'; }
    }
});
editor.appendTo('#editor');
