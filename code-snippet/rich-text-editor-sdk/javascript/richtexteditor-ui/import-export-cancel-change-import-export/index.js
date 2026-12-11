var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.importExportExtension],
    beforeCommandExecute: function (args) {
        if (args.command === 'exportHtml') {
            args.value.fileName = 'Article-' + new Date().toISOString().slice(0, 10) + '.html';
        }
    }
});
editor.appendTo('#editor');
