var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.counterExtension],
    counterSettings: { words: { enable: false } }
});
editor.appendTo('#editor');
