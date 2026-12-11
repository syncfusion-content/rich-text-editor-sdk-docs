import {
    RichTextEditorUI, standardExtension, versionHistoryExtension, IndexedDbVersionHistoryStorage
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension, versionHistoryExtension],
    versionHistorySettings: {
        storage: new IndexedDbVersionHistoryStorage('my-app'),
        documentId: 'article-42',
        user: { id: 'u1', name: 'Alex Morgan' }
    },
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'VersionHistory'] }
});
editor.appendTo('#editor');
