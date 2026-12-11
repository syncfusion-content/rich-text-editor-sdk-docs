// Both editors load basicExtension.
var editorA = new ej.richtexteditorui.RichTextEditorUI({});
editorA.appendTo('#editorA');

var editorB = new ej.richtexteditorui.RichTextEditorUI({ extensions: [ej.richtexteditorui.basicExtension] });
editorB.appendTo('#editorB');
