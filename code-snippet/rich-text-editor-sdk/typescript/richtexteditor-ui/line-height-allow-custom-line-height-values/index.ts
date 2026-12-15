import { RichTextEditorUI, basicExtension, lineHeightExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, lineHeightExtension],
    lineHeight: { supportAllValues: true },
    toolbarSettings: { items: ['LineHeight'] }
});
editor.appendTo('#editor');
