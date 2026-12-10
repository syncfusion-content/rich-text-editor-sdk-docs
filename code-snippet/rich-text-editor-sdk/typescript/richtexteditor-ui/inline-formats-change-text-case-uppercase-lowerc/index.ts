import { RichTextEditorUI, basicExtension, toUpperCaseExtension, toLowerCaseExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, toUpperCaseExtension, toLowerCaseExtension],
    toolbarSettings: { items: ['UpperCase', 'LowerCase'] }
});
editor.appendTo('#editor');
