import { RichTextEditorUI, standardExtension, FileRemovingEventArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    fileRemoving: (args: FileRemovingEventArgs) => {
        args.cancel = true;
    }
});
editor.appendTo('#editor');
