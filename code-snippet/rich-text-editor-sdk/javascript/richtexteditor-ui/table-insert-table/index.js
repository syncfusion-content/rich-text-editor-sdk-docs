var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.tableExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Table'] }
});
editor.appendTo('#editor');
