var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.checklistExtension],
    listSettings: { checklistType: 'Circle' },
    toolbarSettings: { items: ['Checklist'] }
});
editor.appendTo('#editor');
