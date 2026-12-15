import { RichTextEditorUI, basicExtension, audioExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, audioExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Audio'] }
});
editor.appendTo('#editor');
