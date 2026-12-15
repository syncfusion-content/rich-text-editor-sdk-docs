var noteExtension = ej.richtexteditorui.editorDefineExtension({
    name: 'note',
    priority: 10,
    nodes: function () { return [{ name: 'note', group: 'block', content: ej.richtexteditorui.NodeContent.inline().zeroOrMore() }]; },
    domSpecs: function () { return ({ nodes: { note: { toDOM: function () { return ['div', { class: 'e-note' }, 0]; } } } }); }
});

var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, noteExtension]
});
editor.appendTo('#editor');
