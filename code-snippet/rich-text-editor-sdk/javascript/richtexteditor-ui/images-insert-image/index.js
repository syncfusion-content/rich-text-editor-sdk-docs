var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.imageExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Image'] }
});
editor.appendTo('#editor');
