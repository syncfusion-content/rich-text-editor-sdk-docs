var editor = new ej.richtexteditorui.RichTextEditorUI({
    valueFormat: 'html',
    saveInterval: 2000,
    change: function (args) {
        console.log(args.action, args.value);
    }
});
editor.appendTo('#editor');
