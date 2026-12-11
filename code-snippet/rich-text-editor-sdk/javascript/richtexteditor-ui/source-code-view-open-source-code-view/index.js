var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.sourceCodeExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'SourceCode'] }
});
editor.appendTo('#editor');
