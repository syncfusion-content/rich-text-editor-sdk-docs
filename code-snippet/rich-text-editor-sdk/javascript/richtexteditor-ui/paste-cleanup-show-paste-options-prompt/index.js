var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.pasteCleanupExtension],
    pasteCleanupSettings: { prompt: true }
});
editor.appendTo('#editor');
