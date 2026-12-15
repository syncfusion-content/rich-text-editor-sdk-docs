import { RichTextEditorUI, basicExtension, markdownExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, markdownExtension],
    valueFormat: 'markdown',
    value: '## Release notes\n\nThe editor stores content as **Markdown**.'
});
editor.appendTo('#editor');
