var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.fontFamilyExtension],
    fontFamily: {
        width: '160px',
        items: [
            { text: 'Default', value: 'Default' },
            { text: 'Segoe UI', value: 'Segoe UI' },
            { text: 'Roboto', value: 'Roboto' },
            { text: 'Georgia', value: 'Georgia' }
        ]
    },
    toolbarSettings: { items: ['FontName'] }
});
editor.appendTo('#editor');
