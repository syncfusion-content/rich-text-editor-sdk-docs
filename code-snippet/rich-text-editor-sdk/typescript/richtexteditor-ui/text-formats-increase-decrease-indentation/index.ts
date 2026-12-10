import { RichTextEditorUI, basicExtension, indentOutdentExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, indentOutdentExtension],
    toolbarSettings: { items: ['Indent', 'Outdent'] }
});
editor.appendTo('#editor');
