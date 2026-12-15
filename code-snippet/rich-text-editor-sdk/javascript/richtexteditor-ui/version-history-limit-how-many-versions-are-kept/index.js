var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension, ej.richtexteditorui.versionHistoryExtension],
    versionHistorySettings: {
        storage: new ej.richtexteditorui.IndexedDbVersionHistoryStorage('my-app'),
        autoSnapshot: { debounceMs: 5000 },
        retention: { enable: true, maxCount: 50 }
    }
});
editor.appendTo('#editor');
