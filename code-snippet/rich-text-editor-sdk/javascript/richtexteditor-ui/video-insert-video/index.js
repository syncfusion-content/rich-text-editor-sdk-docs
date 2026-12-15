var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.videoExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Video'] }
});
editor.appendTo('#editor');
