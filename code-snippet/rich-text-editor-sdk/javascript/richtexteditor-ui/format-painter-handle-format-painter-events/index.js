var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension],
    formatPainterStateChange: function (args) {
        console.log("Format painter: ".concat(args.previousMode, " -> ").concat(args.mode));
    }
});
editor.appendTo('#editor');
