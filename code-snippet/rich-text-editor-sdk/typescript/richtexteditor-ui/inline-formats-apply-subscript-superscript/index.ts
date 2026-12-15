import { RichTextEditorUI, basicExtension, subscriptExtension, superscriptExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, subscriptExtension, superscriptExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Subscript', 'Superscript'] }
});
editor.appendTo('#editor');
