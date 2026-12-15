import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    toolbarSettings: {
        items: ['Undo', 'Redo', '|', 'Bold', 'Italic', 'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
            'Formats', 'Alignment', 'NumberFormatList', 'BulletFormatList', '|',
            'Link', 'Image', 'Video', 'Table', 'CodeBlock', '|', 'FindReplace', 'SourceCode', 'FullScreen']
    }
});
editor.appendTo('#editor');
