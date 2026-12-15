import { RichTextEditorUI, basicExtension, tableExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, tableExtension],
    tableSettings: { resize: false }
});
editor.appendTo('#editor');
