import { RichTextEditorUI, basicExtension, counterExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, counterExtension]
});
editor.appendTo('#editor');
