import { RichTextEditorUI, basicExtension, printExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, printExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Print'] }
});
editor.appendTo('#editor');
