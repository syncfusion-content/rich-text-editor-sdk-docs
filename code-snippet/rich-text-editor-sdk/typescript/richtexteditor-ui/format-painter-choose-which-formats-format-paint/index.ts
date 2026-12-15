import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    formatPainterSettings: {
        exclude: { blocks: ['*'], attributes: { textStyle: ['fontSize'] } }
    },
    toolbarSettings: { items: ['FormatPainter'] }
});
editor.appendTo('#editor');
