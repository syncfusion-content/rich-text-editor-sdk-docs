var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.resizeExtension],
    resizeSettings: { direction: 'both', minHeight: 200, maxHeight: 800, minWidth: 400, maxWidth: '100%' }
});
editor.appendTo('#editor');
