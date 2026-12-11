import { RichTextEditorUI, basicExtension, clearFormatExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, clearFormatExtension],
    toolbarSettings: { items: ['Bold', 'Italic', 'Underline', '|', 'ClearFormat'] }
});
editor.appendTo('#editor');
