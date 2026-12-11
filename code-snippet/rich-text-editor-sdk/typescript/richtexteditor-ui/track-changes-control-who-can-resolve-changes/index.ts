import { RichTextEditorUI, standardExtension, trackChangesExtension } from '@syncfusion/ej2-richtexteditor-ui';

const isReviewer: boolean = false;

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension, trackChangesExtension],
    trackChangesSettings: {
        user: { id: 'u1', name: 'Alex Morgan' },
        canResolve: (change, action) => action === 'accept' || isReviewer
    }
});
editor.appendTo('#editor');
