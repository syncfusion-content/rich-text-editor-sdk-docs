import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    valueFormat: 'html',
    value: '<h2>Release notes</h2><p>The editor stores content as <strong>HTML</strong>.</p>'
});
editor.appendTo('#editor');
