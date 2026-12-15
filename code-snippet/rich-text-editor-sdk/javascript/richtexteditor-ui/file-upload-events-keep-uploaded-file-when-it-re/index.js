var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension],
    fileRemoving: function (args) {
        args.cancel = true;
    }
});
editor.appendTo('#editor');
