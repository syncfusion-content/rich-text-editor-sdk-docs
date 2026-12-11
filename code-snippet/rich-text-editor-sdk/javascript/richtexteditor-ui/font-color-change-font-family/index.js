var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.fontFamilyExtension, ej.richtexteditorui.fontSizeExtension],
    toolbarSettings: { items: ['FontName', 'FontSize', '|', 'Bold', 'Italic'] }
});
editor.appendTo('#editor');
