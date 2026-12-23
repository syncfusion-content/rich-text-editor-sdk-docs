var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.aiAssistExtension],
    aiAssistSettings: {
        provider: new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' }),
        selectedModel: 'gpt-4o'
    },
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'AIAssist', 'AIQuickActions'] }
});
editor.appendTo('#editor');
