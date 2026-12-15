var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.pasteCleanupExtension],
    pasteCleanupSettings: {
        deniedTags: ['iframe', 'object', 'form'],
        deniedAttrs: ['class', 'id', 'title']
    }
});
editor.appendTo('#editor');
