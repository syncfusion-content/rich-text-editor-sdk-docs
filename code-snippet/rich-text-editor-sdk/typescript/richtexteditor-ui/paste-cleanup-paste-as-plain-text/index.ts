import { RichTextEditorUI, basicExtension, pasteCleanupExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, pasteCleanupExtension],
    pasteCleanupSettings: { plainText: true }
});
editor.appendTo('#editor');
