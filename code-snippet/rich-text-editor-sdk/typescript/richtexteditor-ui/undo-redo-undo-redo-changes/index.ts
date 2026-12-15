import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: { items: ['Undo', 'Redo', '|', 'Bold', 'Italic'] }
});
editor.appendTo('#editor');
