import {
    RichTextEditorUI, IndexedDbVersionHistoryStorage, standardExtension, versionHistoryExtension
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension, versionHistoryExtension],
    versionHistorySettings: {
        storage: new IndexedDbVersionHistoryStorage('my-app'),
        canPerform: (action) => action !== 'delete'
    }
});
editor.appendTo('#editor');
