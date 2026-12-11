import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    toolbarSettings: {
        items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', '|',
            'Formats', 'FontName', 'FontSize', '|', 'NumberFormatList', 'BulletFormatList', '|', 'Link', 'Image', 'Table']
    }
});
editor.appendTo('#editor');
