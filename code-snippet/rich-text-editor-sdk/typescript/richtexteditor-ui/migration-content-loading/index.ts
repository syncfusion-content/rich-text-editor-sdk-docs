import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    valueFormat: 'html',
    value: '<p>Sample content</p>'
});
editor.appendTo('#editor');
