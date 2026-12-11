var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.toUpperCaseExtension, ej.richtexteditorui.toLowerCaseExtension],
    toolbarSettings: { items: ['UpperCase', 'LowerCase'] }
});
editor.appendTo('#editor');
