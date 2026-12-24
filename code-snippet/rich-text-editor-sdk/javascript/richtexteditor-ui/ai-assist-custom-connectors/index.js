var connectors = [
    {
        id: 'docs-search',
        name: 'Docs search',
        description: 'Searches the product documentation',
        tools: [{ id: 'search', description: 'Searches the documentation' }]
    }
];

var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.aiAssistExtension],
    aiAssistSettings: {
        provider: new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' }),
        connectors: connectors,
        allowCustomConnectors: true
    },
    toolbarSettings: { items: ['AIAssist'] }
});
editor.appendTo('#editor');
