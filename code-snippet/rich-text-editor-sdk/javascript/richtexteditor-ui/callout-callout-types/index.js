var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.calloutExtension],
    toolbarSettings: { items: ['CalloutInfo', 'CalloutWarning', 'CalloutNote'] }
});
editor.appendTo('#editor');
