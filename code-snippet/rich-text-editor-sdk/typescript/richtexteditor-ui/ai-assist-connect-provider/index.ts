import { RichTextEditorUI, basicExtension, aiAssistExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, aiAssistExtension],
    aiAssistSettings: {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
        selectedModel: 'gpt-4o'
    },
    toolbarSettings: { items: ['Bold', 'Italic', '|', 'AIAssist', 'AIQuickActions'] }
});
editor.appendTo('#editor');
