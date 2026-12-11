var editor = new ej.richtexteditorui.RichTextEditorUI({
    selectionChanged: function (args) {
        if (!args.empty) {
            console.log("Selected: \"".concat(args.text, "\" (").concat(args.from, "-").concat(args.to, ")"));
        }
    }
});
editor.appendTo('#editor');
