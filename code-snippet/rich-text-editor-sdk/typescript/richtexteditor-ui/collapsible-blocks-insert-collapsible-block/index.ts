import { RichTextEditorUI, basicExtension, collapsibleExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, collapsibleExtension],
    toolbarSettings: { items: ['Formats', '|', 'Collapsible'] }
});
editor.appendTo('#editor');
