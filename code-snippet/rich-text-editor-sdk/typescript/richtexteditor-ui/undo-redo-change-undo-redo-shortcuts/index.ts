import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    keyBindings: { redo: 'ctrl+y' }
});
editor.appendTo('#editor');
