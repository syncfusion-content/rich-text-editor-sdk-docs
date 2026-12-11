var editor = new ej.richtexteditorui.RichTextEditorUI({
    format: {
        width: '140px',
        items: [
            { id: 'Paragraph', text: 'Body text', command: 'paragraph' },
            { id: 'Heading 1', text: 'Title', command: 'heading1' },
            { id: 'Heading 2', text: 'Section', command: 'heading2' }
        ]
    },
    toolbarSettings: { items: ['Formats'] }
});
editor.appendTo('#editor');
