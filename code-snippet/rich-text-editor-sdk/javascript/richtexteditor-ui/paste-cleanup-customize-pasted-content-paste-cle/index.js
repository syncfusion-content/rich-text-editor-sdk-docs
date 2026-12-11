var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.pasteCleanupExtension],
    afterPasteCleanup: function (args) {
        console.log("Pasted from ".concat(args.pasteSource));
        args.value = args.value.replace(/Confidential/g, '');
    }
});
editor.appendTo('#editor');
