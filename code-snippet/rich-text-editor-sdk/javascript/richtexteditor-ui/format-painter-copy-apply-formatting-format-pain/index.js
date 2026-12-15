var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension],
    toolbarSettings: { items: ['Bold', 'Italic', 'FontColor', '|', 'FormatPainter'] }
});
editor.appendTo('#editor');
