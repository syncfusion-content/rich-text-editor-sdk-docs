import { RichTextEditorUI, standardExtension, trackChangesExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension, trackChangesExtension],
    trackChangesSettings: {
        user: { id: 'u1', name: 'Alex Morgan', color: '#2563EB' }
    },
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'TrackChanges'] }
});
editor.appendTo('#editor');
