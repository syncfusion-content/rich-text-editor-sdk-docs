var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.lineHeightExtension],
    lineHeight: { supportAllValues: true },
    toolbarSettings: { items: ['LineHeight'] }
});
editor.appendTo('#editor');
