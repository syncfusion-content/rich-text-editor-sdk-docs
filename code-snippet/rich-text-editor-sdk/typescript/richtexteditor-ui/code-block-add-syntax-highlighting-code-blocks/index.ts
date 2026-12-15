import { RichTextEditorUI, basicExtension, codeBlockExtension, codeBlockList, CodeBlockLanguageChangeEventArgs } from '@syncfusion/ej2-richtexteditor-ui';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, codeBlockExtension],
    codeBlockSettings: {
        languages: codeBlockList,
        languageChange: (args: CodeBlockLanguageChangeEventArgs) => {
            console.log(`Code block changed from ${args.previousLanguage} to ${args.language}`);
        }
    },
    toolbarSettings: { items: ['CodeBlock'] }
});
editor.appendTo('#editor');
