var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.resizeExtension],
    resizeStop: function (args) {
        localStorage.setItem('editorHeight', String(args.height));
    }
});
editor.appendTo('#editor');
