var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.aiAssistExtension],
    aiAssistSettings: {
        provider: new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' }),
        promptSuggestions: [
            'Summarize the selected text in three bullet points',
            'Check this document for passive voice',
            'Draft a short meeting agenda from these notes'
        ]
    },
    toolbarSettings: { items: ['AIAssist'] }
});
editor.appendTo('#editor');
