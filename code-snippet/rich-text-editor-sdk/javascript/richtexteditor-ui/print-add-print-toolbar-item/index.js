var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.printExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Print'] }
});
editor.appendTo('#editor');
