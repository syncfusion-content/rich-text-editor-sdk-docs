import { RichTextEditorUI, basicExtension, fontFamilyExtension, fontSizeExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, fontFamilyExtension, fontSizeExtension],
    toolbarSettings: { items: ['FontName', 'FontSize', '|', 'Bold', 'Italic'] }
});
editor.appendTo('#editor');
