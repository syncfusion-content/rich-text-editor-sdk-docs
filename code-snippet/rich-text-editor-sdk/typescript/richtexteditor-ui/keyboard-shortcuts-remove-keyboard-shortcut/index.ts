import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    keyBindings: { strikethrough: '' }
});
editor.appendTo('#editor');
