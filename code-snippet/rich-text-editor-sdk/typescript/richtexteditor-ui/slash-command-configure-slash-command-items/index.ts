import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    slashCommandSettings: {
        items: ['Paragraph', 'Heading 1', 'Heading 2', 'BulletList', 'NumberedList', 'Table', 'Image']
    }
});
editor.appendTo('#editor');
