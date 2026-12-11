var wordCountBar = ej.richtexteditorui.editorDefineUIExtension({
    name: 'wordCountBar',
    defaultOptions: { template: '<span>${words} words</span>' },
    create: function (editor, context, options) {
        var bar = document.createElement('div');
        editor.element.appendChild(bar);
        var count = function () { return ({ words: editor.getText().split(/\s+/).filter(Boolean).length }); };
        var view = context.renderTemplate(options.template, count(), bar);
        var update = function () { return view.update(count()); };
        editor.addEventListener('change', update);
        return {
            destroy: function () {
                editor.removeEventListener('change', update);
                view.destroy();
                bar.remove();
            }
        };
    }
});

var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, wordCountBar]
});
editor.appendTo('#editor');
