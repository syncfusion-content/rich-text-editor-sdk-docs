var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.alignmentExtension],
    toolbarSettings: { items: ['Formats', '|', 'Alignment'] }
});
editor.appendTo('#editor');
