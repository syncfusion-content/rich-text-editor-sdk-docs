import {
    RichTextEditorUI, standardExtension, FormatPainterStateChangeEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    formatPainterStateChange: (args: FormatPainterStateChangeEventArgs) => {
        console.log(`Format painter: ${args.previousMode} -> ${args.mode}`);
    }
});
editor.appendTo('#editor');
