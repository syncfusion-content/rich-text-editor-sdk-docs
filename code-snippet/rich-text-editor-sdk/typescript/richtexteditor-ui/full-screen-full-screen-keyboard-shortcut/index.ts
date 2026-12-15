import { RichTextEditorUI, basicExtension, fullScreenExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fullScreenExtension],
    keyBindings: { 'full-screen': 'ctrl+shift+g' }
});
editor.appendTo('#editor');
