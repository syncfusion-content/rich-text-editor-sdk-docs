var editor = new ej.richtexteditorui.RichTextEditorUI({
    beforeKeyAction: function (args) {
        if (args.key === 'Enter' && args.originalEvent.ctrlKey) {
            args.cancel = true;
            submitMessage();
        }
    }
});
editor.appendTo('#editor');

function submitMessage() { }
