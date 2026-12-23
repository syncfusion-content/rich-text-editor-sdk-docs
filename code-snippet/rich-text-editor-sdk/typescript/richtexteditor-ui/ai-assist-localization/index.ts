import { RichTextEditorUI, basicExtension, aiAssistExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';
import { L10n } from '@syncfusion/ej2-base';

L10n.load({
    'en-US': {
        'richtexteditor-ui': {
            'aiAssist': 'Ask our assistant',
            'aiPromptPlaceholder': 'Ask about this article'
        }
    }
});

const editor: RichTextEditorUI = new RichTextEditorUI({
    locale: 'en-US',
    extensions: [basicExtension, aiAssistExtension],
    aiAssistSettings: {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
    },
    toolbarSettings: { items: ['AIAssist'] }
});
editor.appendTo('#editor');
