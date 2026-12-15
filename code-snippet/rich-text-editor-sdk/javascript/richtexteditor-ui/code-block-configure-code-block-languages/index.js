var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.codeBlockExtension],
    codeBlockSettings: {
        languages: [
            { language: 'plaintext', label: 'Plain text' },
            { language: 'typescript', label: 'TypeScript' },
            { language: 'json', label: 'JSON' }
        ]
    },
    toolbarSettings: { items: ['CodeBlock'] }
});
editor.appendTo('#editor');
