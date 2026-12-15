var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.fullScreenExtension],
    beforeCommandExecute: function (args) {
        if (args.command === 'enterFullScreen' && window.innerWidth < 600) {
            args.cancel = true;
        }
    }
});
editor.appendTo('#editor');
