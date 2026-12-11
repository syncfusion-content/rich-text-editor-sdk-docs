var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension],
    dialogSettings: { target: 'body', modalMode: 'Modal', zIndex: 2000 }
});
editor.appendTo('#editor');
