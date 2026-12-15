var editor = new ej.richtexteditorui.RichTextEditorUI({
    beforeCommandExecute: function (args) {
        if (args.command === 'bold' && args.source === 'keyboard') {
            args.cancel = true;
        }
    },
    commandExecuted: function (args) {
        console.log("".concat(args.command, ": ").concat(args.status));
    }
});
editor.appendTo('#editor');
