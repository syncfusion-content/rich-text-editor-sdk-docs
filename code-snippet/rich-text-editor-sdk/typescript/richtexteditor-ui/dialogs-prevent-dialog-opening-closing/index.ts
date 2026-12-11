import { RichTextEditorUI, standardExtension, BeforeDialogOpenEventArgs } from '@syncfusion/ej2-richtexteditor-ui';

const userCanUpload: boolean = false;

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    beforeDialogOpen: (args: BeforeDialogOpenEventArgs) => {
        if (args.source === 'Image' && !userCanUpload) {
            args.cancel = true;
        }
    }
});
editor.appendTo('#editor');
