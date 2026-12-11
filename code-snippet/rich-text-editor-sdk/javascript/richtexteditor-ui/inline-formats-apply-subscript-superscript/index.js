var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.subscriptExtension, ej.richtexteditorui.superscriptExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Subscript', 'Superscript'] }
});
editor.appendTo('#editor');
