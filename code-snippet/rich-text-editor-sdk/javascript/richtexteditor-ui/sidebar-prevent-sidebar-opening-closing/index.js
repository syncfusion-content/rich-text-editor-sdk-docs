var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension, ej.richtexteditorui.commentsExtension],
    beforeSidebarOpen: function (args) {
        console.log("Opening ".concat(args.panelId, " in ").concat(args.mode, " layout"));
    }
});
editor.appendTo('#editor');
