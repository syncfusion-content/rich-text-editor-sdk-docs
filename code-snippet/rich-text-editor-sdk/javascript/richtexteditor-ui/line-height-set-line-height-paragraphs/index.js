var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.lineHeightExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'LineHeight'] }
});
editor.appendTo('#editor');
