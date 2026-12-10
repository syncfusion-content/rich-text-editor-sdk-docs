import { RichTextEditorUI, basicExtension, codeBlockExtension, codeBlockList } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, codeBlockExtension],
    codeBlockSettings: { languages: codeBlockList },
    toolbarSettings: { items: ['Formats', '|', 'CodeBlock'] }
});
editor.appendTo('#editor');
