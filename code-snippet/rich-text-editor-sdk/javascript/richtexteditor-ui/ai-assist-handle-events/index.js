var editor = new ej.richtexteditorui.RichTextEditorUI({
    extensions: [ej.richtexteditorui.basicExtension, ej.richtexteditorui.aiAssistExtension],
    aiAssistSettings: {
        provider: new ej.interactivechat.OpenAIProvider({ url: 'https://example.com/api/chat' })
    },
    toolbarSettings: { items: ['AIAssist'] },
    beforeAIPromptSend: function (args) {
        console.log('Prompt sent: ' + args.prompt);
    },
    aiResponseError: function (args) {
        console.log('Response failed for prompt: ' + args.prompt);
    }
});
editor.appendTo('#editor');
