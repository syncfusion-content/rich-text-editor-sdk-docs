var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.codeBlockExtension],
    codeBlockSettings: {
        languages: ej.richtexteditorui.codeBlockList,
        languageChange: function (args) {
            console.log("Code block changed from ".concat(args.previousLanguage, " to ").concat(args.language));
        }
    }
});
editor.appendTo('#editor');
