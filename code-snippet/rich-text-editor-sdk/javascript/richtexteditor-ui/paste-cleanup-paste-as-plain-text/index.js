var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.pasteCleanupExtension],
    pasteCleanupSettings: { plainText: true }
});
editor.appendTo('#editor');
