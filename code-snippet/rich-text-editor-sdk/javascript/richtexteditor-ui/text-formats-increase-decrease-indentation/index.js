var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.indentOutdentExtension],
    toolbarSettings: { items: ['Indent', 'Outdent'] }
});
editor.appendTo('#editor');
