var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.clearFormatExtension],
    toolbarSettings: { items: ['Bold', 'Italic', 'Underline', '|', 'ClearFormat'] }
});
editor.appendTo('#editor');
