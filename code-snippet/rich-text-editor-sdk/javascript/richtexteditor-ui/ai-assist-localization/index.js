ej.base.L10n.load({
    'en-US': {
        'richtexteditor-ui': {
            'aiAssist': 'Ask our assistant',
            'aiPromptPlaceholder': 'Ask about this article'
        }
    }
});

var editor = new ej.richtexteditorui.RichTextEditorUI({
    locale: 'en-US',
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.aiAssistExtension],
    aiAssistSettings: {
        provider: new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' })
    },
    toolbarSettings: { items: ['AIAssist'] }
});
editor.appendTo('#editor');
