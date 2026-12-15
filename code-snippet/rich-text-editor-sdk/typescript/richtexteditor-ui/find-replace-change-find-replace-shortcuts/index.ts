import { RichTextEditorUI, basicExtension, findReplaceExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, findReplaceExtension],
    keyBindings: { find: 'ctrl+shift+f', replace: 'ctrl+shift+h' }
});
editor.appendTo('#editor');
