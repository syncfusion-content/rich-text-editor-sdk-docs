import { RichTextEditorUI, basicExtension, findReplaceExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, findReplaceExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'FindReplace'] }
});
editor.appendTo('#editor');
