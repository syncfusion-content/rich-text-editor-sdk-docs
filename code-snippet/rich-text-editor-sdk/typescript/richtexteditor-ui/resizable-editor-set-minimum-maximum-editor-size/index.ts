import { RichTextEditorUI, basicExtension, resizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, resizeExtension],
    resizeSettings: { direction: 'both', minHeight: 200, maxHeight: 800, minWidth: 400, maxWidth: '100%' }
});
editor.appendTo('#editor');
