var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.fullScreenExtension],
    fullScreenMode: 'document',
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'FullScreen'] }
});
editor.appendTo('#editor');
