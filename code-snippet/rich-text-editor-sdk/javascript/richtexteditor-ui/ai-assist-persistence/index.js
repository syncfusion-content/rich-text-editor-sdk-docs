var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.aiAssistExtension],
    aiAssistSettings: {
        provider: new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' }),
        persistenceAdapter: new ej.interactivechat.LocalPersistence()
    },
    toolbarSettings: { items: ['AIAssist'] }
});
editor.appendTo('#editor');
