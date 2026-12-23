import {
    RichTextEditorUI, basicExtension, aiAssistExtension, AIPromptSendEventArgs, AIResponseErrorEventArgs
} from '@syncfusion/ej2-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

function beforeAIPromptSend(args: AIPromptSendEventArgs): void {
    console.log('Prompt sent: ' + args.prompt);
}

function aiResponseError(args: AIResponseErrorEventArgs): void {
    console.log('Response failed for prompt: ' + args.prompt);
}

const editor: RichTextEditorUI = new RichTextEditorUI({
    extensions: [basicExtension, aiAssistExtension],
    aiAssistSettings: {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
    },
    toolbarSettings: { items: ['AIAssist'] },
    beforeAIPromptSend: beforeAIPromptSend,
    aiResponseError: aiResponseError
});
editor.appendTo('#editor');
