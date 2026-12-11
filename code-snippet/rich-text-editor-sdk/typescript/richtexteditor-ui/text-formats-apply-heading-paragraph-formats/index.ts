import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    toolbarSettings: { items: ['Formats', '|', 'Heading 1', 'Heading 2', 'Paragraph'] }
});
editor.appendTo('#editor');
