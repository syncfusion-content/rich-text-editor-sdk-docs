import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    toolbarSettings: { type: 'Scrollable' }
});
editor.appendTo('#editor');
