var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension],
    formatPainterSettings: {
        exclude: { blocks: ['*'], attributes: { textStyle: ['fontSize'] } }
    },
    toolbarSettings: { items: ['FormatPainter'] }
});
editor.appendTo('#editor');
