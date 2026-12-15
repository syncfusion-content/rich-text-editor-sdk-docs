import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    dialogSettings: { target: 'body', modalMode: 'Modal', zIndex: 2000 }
});
editor.appendTo('#editor');
