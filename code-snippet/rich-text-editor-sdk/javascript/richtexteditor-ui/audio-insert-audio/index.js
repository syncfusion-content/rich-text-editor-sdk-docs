var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.audioExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Audio'] }
});
editor.appendTo('#editor');
