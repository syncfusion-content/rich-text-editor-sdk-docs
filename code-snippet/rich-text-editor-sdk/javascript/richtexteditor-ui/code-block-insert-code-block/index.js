var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.codeBlockExtension],
    codeBlockSettings: { languages: ej.richtexteditorui.codeBlockList },
    toolbarSettings: { items: ['Formats', '|', 'CodeBlock'] }
});
editor.appendTo('#editor');
