var editor = new ej.richtexteditorui.RichTextEditorUI({
    linkSettings: {
        defaultTarget: '_self',
        linkOnPaste: false,
        allowedProtocols: ['https', 'mailto']
    },
    toolbarSettings: { items: ['Link'] }
});
editor.appendTo('#editor');
