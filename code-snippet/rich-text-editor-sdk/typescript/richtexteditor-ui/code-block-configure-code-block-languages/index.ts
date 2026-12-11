import { RichTextEditorUI, basicExtension, codeBlockExtension } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, codeBlockExtension],
    codeBlockSettings: {
        languages: [
            { language: 'plaintext', label: 'Plain text' },
            { language: 'typescript', label: 'TypeScript' },
            { language: 'json', label: 'JSON' }
        ]
    },
    toolbarSettings: { items: ['CodeBlock'] }
});
editor.appendTo('#editor');
