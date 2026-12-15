var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.resizeExtension],
    resizeSettings: { direction: 'both' }
});
editor.appendTo('#editor');
