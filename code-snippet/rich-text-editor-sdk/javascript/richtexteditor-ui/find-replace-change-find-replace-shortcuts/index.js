var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.findReplaceExtension],
    keyBindings: { find: 'ctrl+shift+f', replace: 'ctrl+shift+h' }
});
editor.appendTo('#editor');
