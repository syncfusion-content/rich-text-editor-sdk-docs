ej.base.L10n.load({
    'de-DE': {
        'richtexteditor-ui': {
            undo: 'Rückgängig',
            redo: 'Wiederholen',
            bold: 'Fett',
            italic: 'Kursiv',
            underline: 'Unterstrichen',
            strikethrough: 'Durchgestrichen'
        }
    }
});

var editor = new ej.richtexteditorui.RichTextEditorUI({
    locale: 'de-DE',
    toolbarSettings: { items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough'] }
});
editor.appendTo('#editor');
