import { RichTextEditorUI, basicExtension, pasteCleanupExtension, PasteCleanupArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, pasteCleanupExtension],
    afterPasteCleanup: (args: PasteCleanupArgs) => {
        console.log(`Pasted from ${args.pasteSource}`);
        args.value = args.value.replace(/Confidential/g, '');
    }
});
editor.appendTo('#editor');
