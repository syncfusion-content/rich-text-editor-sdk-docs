var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.markdownExtension],
    valueFormat: 'markdown',
    value: '## Release notes\n\nThe editor stores content as **Markdown**.'
});
editor.appendTo('#editor');
