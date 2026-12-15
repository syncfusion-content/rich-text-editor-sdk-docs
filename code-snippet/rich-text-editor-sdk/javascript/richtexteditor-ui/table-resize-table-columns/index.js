var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.tableExtension],
    tableSettings: { resize: false }
});
editor.appendTo('#editor');
