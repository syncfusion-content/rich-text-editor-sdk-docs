var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.checklistExtension],
    toolbarSettings: { items: ['NumberFormatList', 'BulletFormatList', 'Checklist'] }
});
editor.appendTo('#editor');
