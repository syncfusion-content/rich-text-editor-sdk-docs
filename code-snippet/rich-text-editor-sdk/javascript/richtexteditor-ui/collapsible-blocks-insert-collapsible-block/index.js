var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.collapsibleExtension],
    toolbarSettings: { items: ['Formats', '|', 'Collapsible'] }
});
editor.appendTo('#editor');
