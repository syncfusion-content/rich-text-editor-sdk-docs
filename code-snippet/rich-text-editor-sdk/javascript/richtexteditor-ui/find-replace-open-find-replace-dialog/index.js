var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.findReplaceExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'FindReplace'] }
});
editor.appendTo('#editor');
