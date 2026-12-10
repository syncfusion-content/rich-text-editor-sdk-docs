var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.imageExtension],
    imageSettings: {
        allowedTypes: ['.png', '.jpg'],
        maxFileSize: 5000000,
        saveFormat: 'Base64',
        display: 'break',
        dimension: { width: 600, height: 'auto', maxWidth: 800 }
    },
    toolbarSettings: { items: ['Image'] }
});
editor.appendTo('#editor');
