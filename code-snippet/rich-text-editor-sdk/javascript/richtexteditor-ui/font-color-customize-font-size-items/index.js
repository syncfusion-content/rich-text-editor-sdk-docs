var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.fontSizeExtension],
    fontSize: {
        width: '80px',
        items: [
            { text: 'Default', value: 'Default' },
            { text: '12', value: '12px' },
            { text: '16', value: '16px' },
            { text: '20', value: '20px' },
            { text: '32', value: '32px' }
        ]
    },
    toolbarSettings: { items: ['FontSize'] }
});
editor.appendTo('#editor');
