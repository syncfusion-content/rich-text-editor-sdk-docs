import { RichTextEditorUI, basicExtension, aiAssistExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { OpenAIProvider, LocalPersistence } from '@syncfusion/ej2-interactive-chat';

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, aiAssistExtension],
    aiAssistSettings: {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
        persistenceAdapter: new LocalPersistence()
    },
    toolbarSettings: { items: ['AIAssist'] }
});
editor.appendTo('#editor');
