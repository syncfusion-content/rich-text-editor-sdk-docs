var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.clearFormatExtension],
    clearFormatSettings: { clearInlineFormat: true, clearBlockFormat: true },
    toolbarSettings: { items: ['Formats', 'Bold', '|', 'ClearFormat'] }
});
editor.appendTo('#editor');
