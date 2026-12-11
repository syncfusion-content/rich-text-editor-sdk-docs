import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    keyBindings: {
        bold: 'alt+b',
        redo: 'ctrl+y',
        link: 'ctrl+shift+k'
    }
});
editor.appendTo('#editor');
