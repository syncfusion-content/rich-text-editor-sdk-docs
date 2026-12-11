var editor = new ej.richtexteditorui.RichTextEditorUI({
    toolbarSettings: {
        updatedToolbarStatus: function (args) {
            console.log(args.activeMarks, args.blockFormats, args.styles);
        }
    }
});
editor.appendTo('#editor');
