import { RichTextEditorUI, basicExtension, clearFormatExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, clearFormatExtension],
    clearFormatSettings: { clearInlineFormat: true, clearBlockFormat: true },
    toolbarSettings: { items: ['Formats', 'Bold', '|', 'ClearFormat'] }
});
editor.appendTo('#editor');
