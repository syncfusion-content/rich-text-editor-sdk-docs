import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, aiAssistExtension, RichTextEditorUIModel,
    AIAssistSettingsModel, ToolbarSettingsModel, AIPromptSendEventArgs, AIResponseErrorEventArgs
} from '@syncfusion/ej2-angular-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [aiAssistSettings]='aiAssistSettings'
            [toolbarSettings]='toolbarSettings'
            (beforeAIPromptSend)='onBeforeAIPromptSend($event)'
            (aiResponseError)='onAIResponseError($event)'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, aiAssistExtension];

    public aiAssistSettings: AIAssistSettingsModel = {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['AIAssist'] };

    public onBeforeAIPromptSend(args: AIPromptSendEventArgs): void {
        console.log('Prompt sent: ' + args.prompt);
    }

    public onAIResponseError(args: AIResponseErrorEventArgs): void {
        console.log('Response failed for prompt: ' + args.prompt);
    }
}
