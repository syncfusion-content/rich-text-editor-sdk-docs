var models = [
    { id: 'fast', name: 'Fast', description: 'Quick answers for short edits' },
    { id: 'large', name: 'Large', description: 'Detailed answers for long documents' }
];

var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.aiAssistExtension],
    aiAssistSettings: {
        provider: new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' }),
        models: models,
        selectedModel: 'fast'
    },
    toolbarSettings: { items: ['AIAssist'] }
});
editor.appendTo('#editor');
