import {
    RichTextEditorUI, IndexedDbVersionHistoryStorage, standardExtension, versionHistoryExtension
} from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension, versionHistoryExtension],
    versionHistorySettings: {
        storage: new IndexedDbVersionHistoryStorage('my-app'),
        autoSnapshot: { debounceMs: 5000 },
        retention: { enable: true, maxCount: 50 }
    }
});
editor.appendTo('#editor');
