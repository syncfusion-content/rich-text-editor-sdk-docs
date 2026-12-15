import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    readOnly: true,
    valueFormat: 'html',
    value: '<p>This content cannot be edited.</p>'
});
editor.appendTo('#editor');
