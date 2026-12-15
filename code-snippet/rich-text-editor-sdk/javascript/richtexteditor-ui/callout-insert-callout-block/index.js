var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.calloutExtension],
    toolbarSettings: { items: ['Formats', '|', 'Callout'] }
});
editor.appendTo('#editor');
