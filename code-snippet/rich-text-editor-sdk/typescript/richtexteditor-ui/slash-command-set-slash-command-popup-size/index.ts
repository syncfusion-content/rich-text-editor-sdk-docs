import { RichTextEditorUI, standardExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [standardExtension],
    slashCommandSettings: { popupWidth: '360px', popupHeight: 400 }
});
editor.appendTo('#editor');
