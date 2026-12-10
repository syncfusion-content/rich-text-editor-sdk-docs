var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.counterExtension],
    counterSettings: {
        characters: { limit: 500, autoTrim: true },
        words: { limit: 100 }
    }
});
editor.appendTo('#editor');
