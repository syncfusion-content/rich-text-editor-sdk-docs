import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Link'] }
});
editor.appendTo('#editor');
