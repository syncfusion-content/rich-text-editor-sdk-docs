var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.fontColorExtension, ej.richtexteditorui.backgroundColorExtension],
    toolbarSettings: { items: ['FontColor', 'BackgroundColor'] }
});
editor.appendTo('#editor');
