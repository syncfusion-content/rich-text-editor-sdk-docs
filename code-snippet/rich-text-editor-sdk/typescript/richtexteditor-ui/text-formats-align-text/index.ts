import { RichTextEditorUI, basicExtension, alignmentExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, alignmentExtension],
    toolbarSettings: { items: ['Formats', '|', 'Alignment'] }
});
editor.appendTo('#editor');
