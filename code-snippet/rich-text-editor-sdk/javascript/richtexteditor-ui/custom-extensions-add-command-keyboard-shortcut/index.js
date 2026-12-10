var blockCounter = {
    name: 'blockCounter',
    commands: function () { return [{
            name: 'countBlocks',
            canExecute: function (context) { return !!context.document; },
            execute: function (context) {
                console.log('Count the blocks of the document here.');
            }
        }]; },
    keyboardShortcuts: function () {
        var scope = this;
        return {
            'Mod-Shift-y': function () {
                scope.editor.execute('countBlocks');
                return true;
            }
        };
    }
};

var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.editorDefineExtension(blockCounter)]
});
editor.appendTo('#editor');
