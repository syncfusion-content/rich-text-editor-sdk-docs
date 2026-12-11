import { RichTextEditorUI, basicExtension, tableExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, tableExtension],
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'Table'] }
});
editor.appendTo('#editor');
