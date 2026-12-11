import { RichTextEditorUI, basicExtension, videoExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, videoExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Video'] }
});
editor.appendTo('#editor');
