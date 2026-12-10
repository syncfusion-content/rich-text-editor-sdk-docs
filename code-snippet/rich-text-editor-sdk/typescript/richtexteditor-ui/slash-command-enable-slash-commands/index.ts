import { RichTextEditorUI, basicExtension, slashCommandExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, slashCommandExtension]
});
editor.appendTo('#editor');
