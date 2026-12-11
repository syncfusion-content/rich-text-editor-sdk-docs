import { RichTextEditorUI, basicExtension, sourceCodeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, sourceCodeExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'SourceCode'] }
});
editor.appendTo('#editor');
