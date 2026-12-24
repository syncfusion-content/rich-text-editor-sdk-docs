import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, aiAssistExtension, RichTextEditorUIModel,
    AIAssistSettingsModel, AIQuickAction, ToolbarSettingsModel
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
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, aiAssistExtension];

    public quickActions: AIQuickAction[] = [
        { id: 'fix', text: 'Fix grammar', prompt: 'Fix the grammar and spelling of the text', context: 'Selection' },
        { id: 'formal', text: 'Make formal', prompt: 'Rewrite the text in a formal tone', context: 'Selection' },
        { id: 'summary', text: 'Summarize document', prompt: 'Summarize the document in three bullet points', context: 'Document' }
    ];

    public aiAssistSettings: AIAssistSettingsModel = {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
        quickActions: this.quickActions
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['AIQuickActions'] };
}
