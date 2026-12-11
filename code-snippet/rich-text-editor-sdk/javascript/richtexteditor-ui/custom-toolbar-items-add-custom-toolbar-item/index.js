var editor = new ej.richtexteditorui.RichTextEditorUI({
    toolbarSettings: {
        items: ['Bold', 'Italic', '|',
            { actionId: 'insertSignature', tooltipText: 'Insert signature', prefixIcon: 'e-icons e-signature' }
        ]
    }
});
editor.appendTo('#editor');
