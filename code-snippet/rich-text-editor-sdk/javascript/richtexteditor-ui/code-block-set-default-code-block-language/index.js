var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.codeBlockExtension],
    codeBlockSettings: { defaultLanguage: 'typescript', languages: ej.richtexteditorui.codeBlockList }
});
editor.appendTo('#editor');
