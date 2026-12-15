import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    enableFormSupport: true,
    valueFormat: 'html',
    value: '<p>Draft article</p>'
});
editor.appendTo('#editor');
