var quickActions = [
    { id: 'fix', text: 'Fix grammar', prompt: 'Fix the grammar and spelling of the text', context: 'Selection' },
    { id: 'formal', text: 'Make formal', prompt: 'Rewrite the text in a formal tone', context: 'Selection' },
    { id: 'summary', text: 'Summarize document', prompt: 'Summarize the document in three bullet points', context: 'Document' }
];

var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.aiAssistExtension],
    aiAssistSettings: {
        provider: new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' }),
        quickActions: quickActions
    },
    toolbarSettings: { items: ['AIQuickActions'] }
});
editor.appendTo('#editor');
