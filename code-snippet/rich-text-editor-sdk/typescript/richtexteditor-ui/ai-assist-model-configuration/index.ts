import { RichTextEditorUI, basicExtension, aiAssistExtension } from '@syncfusion/ej2-richtexteditor-ui';
import { OpenAIProvider, ModelInfo } from '@syncfusion/ej2-interactive-chat';

const models: ModelInfo[] = [
    { id: 'fast', name: 'Fast', description: 'Quick answers for short edits' },
    { id: 'large', name: 'Large', description: 'Detailed answers for long documents' }
];

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, aiAssistExtension],
    aiAssistSettings: {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
        models: models,
        selectedModel: 'fast'
    },
    toolbarSettings: { items: ['AIAssist'] }
});
editor.appendTo('#editor');
