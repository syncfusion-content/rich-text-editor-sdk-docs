var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.standardExtension],
    slashCommandSettings: {
        items: ['Paragraph', 'Heading 1', 'Heading 2', 'BulletList', 'NumberedList', 'Table', 'Image']
    }
});
editor.appendTo('#editor');
