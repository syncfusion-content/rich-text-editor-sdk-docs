import { RichTextEditorUI, basicExtension, aiAssistExtension, AIQuickAction } from '@syncfusion/ej2-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const quickActions: AIQuickAction[] = [
    { id: 'fix', text: 'Fix grammar', prompt: 'Fix the grammar and spelling of the text', context: 'Selection' },
    { id: 'formal', text: 'Make formal', prompt: 'Rewrite the text in a formal tone', context: 'Selection' },
    { id: 'summary', text: 'Summarize document', prompt: 'Summarize the document in three bullet points', context: 'Document' }
];

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, aiAssistExtension],
    aiAssistSettings: {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
        quickActions: quickActions
    },
    toolbarSettings: { items: ['AIQuickActions'] }
});
editor.appendTo('#editor');
