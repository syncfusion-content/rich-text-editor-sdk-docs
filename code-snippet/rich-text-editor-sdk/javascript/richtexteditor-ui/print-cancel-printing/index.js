var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.printExtension],
    beforeCommandExecute: function (args) {
        if (args.command === 'print' && editor.getText().trim() === '') {
            args.cancel = true;
        }
    }
});
editor.appendTo('#editor');
