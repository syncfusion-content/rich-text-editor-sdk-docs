var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.fullScreenExtension],
    keyBindings: { 'full-screen': 'ctrl+shift+g' }
});
editor.appendTo('#editor');
