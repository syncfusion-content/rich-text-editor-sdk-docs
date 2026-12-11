import { RichTextEditorUI, basicExtension, imageExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, imageExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Image'] }
});
editor.appendTo('#editor');
