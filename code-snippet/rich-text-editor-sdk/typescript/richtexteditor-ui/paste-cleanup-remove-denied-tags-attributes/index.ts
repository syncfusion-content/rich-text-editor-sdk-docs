import { RichTextEditorUI, basicExtension, pasteCleanupExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, pasteCleanupExtension],
    pasteCleanupSettings: {
        deniedTags: ['iframe', 'object', 'form'],
        deniedAttrs: ['class', 'id', 'title']
    }
});
editor.appendTo('#editor');
