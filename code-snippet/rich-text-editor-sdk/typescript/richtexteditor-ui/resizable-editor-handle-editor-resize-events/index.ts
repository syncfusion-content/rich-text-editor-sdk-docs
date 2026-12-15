import { RichTextEditorUI, ResizeStopEventArgs, basicExtension, resizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, resizeExtension],
    resizeStop: (args: ResizeStopEventArgs) => {
        localStorage.setItem('editorHeight', String(args.height));
    }
});
editor.appendTo('#editor');
