import { RichTextEditorUI, basicExtension, resizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, resizeExtension],
    resizeSettings: { direction: 'both' }
});
editor.appendTo('#editor');
