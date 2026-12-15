import { RichTextEditorUI, basicExtension, fullScreenExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fullScreenExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'FullScreen'] }
});
editor.appendTo('#editor');
