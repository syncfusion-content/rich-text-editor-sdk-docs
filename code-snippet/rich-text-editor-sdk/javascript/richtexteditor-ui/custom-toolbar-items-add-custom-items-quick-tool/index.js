var editor = new ej.richtexteditorui.RichTextEditorUI({
    quickToolbarSettings: {
        link: ['Open', 'Edit', 'Remove', '|',
            { actionId: 'shareLink', tooltipText: 'Share link', prefixIcon: 'e-icons e-share' }]
    }
});
editor.appendTo('#editor');
