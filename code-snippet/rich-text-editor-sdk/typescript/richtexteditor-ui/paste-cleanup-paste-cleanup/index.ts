import { RichTextEditorUI, basicExtension, pasteCleanupExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, pasteCleanupExtension]
});
editor.appendTo('#editor');
