import { RichTextEditorUI, basicExtension, codeBlockExtension, codeBlockList } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, codeBlockExtension],
    codeBlockSettings: { defaultLanguage: 'typescript', languages: codeBlockList },
    toolbarSettings: { items: ['CodeBlock'] }
});
editor.appendTo('#editor');
