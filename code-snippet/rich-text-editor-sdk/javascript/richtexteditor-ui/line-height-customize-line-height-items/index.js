var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.lineHeightExtension],
    lineHeight: {
        items: [
            { text: 'Default', value: 'Default' },
            { text: 'Single', value: '1' },
            { text: 'Relaxed', value: '1.6' },
            { text: 'Double', value: '2' }
        ]
    },
    toolbarSettings: { items: ['LineHeight'] }
});
editor.appendTo('#editor');
