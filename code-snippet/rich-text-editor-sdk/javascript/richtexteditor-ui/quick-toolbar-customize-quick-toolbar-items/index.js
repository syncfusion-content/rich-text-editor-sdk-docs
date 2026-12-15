var editor = new ej.richtexteditorui.RichTextEditorUI({
    quickToolbarSettings: {
        image: ['AltText', 'Caption', '|', 'Replace', 'Remove'],
        table: ['Row', 'Column', '|', 'MergeCells', 'CellProperties', 'TableProperties', '|', 'Remove']
    }
});
editor.appendTo('#editor');
