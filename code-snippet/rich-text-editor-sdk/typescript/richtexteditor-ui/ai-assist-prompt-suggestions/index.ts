import { RichTextEditorUI, basicExtension, aiAssistExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, aiAssistExtension],
    aiAssistSettings: {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
        promptSuggestions: [
            'Summarize the selected text in three bullet points',
            'Check this document for passive voice',
            'Draft a short meeting agenda from these notes'
        ]
    },
    toolbarSettings: { items: ['AIAssist'] }
});
editor.appendTo('#editor');
