var userCanUpload = false;

var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension],
    beforeDialogOpen: function (args) {
        if (args.source === 'Image' && !userCanUpload) {
            args.cancel = true;
        }
    }
});
editor.appendTo('#editor');
