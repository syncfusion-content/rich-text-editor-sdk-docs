import { Component } from '@angular/core';
import { L10n } from '@syncfusion/ej2-base';
import {
    RichTextEditorUIModule, basicExtension, aiAssistExtension, RichTextEditorUIModel,
    AIAssistSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';
import { OpenAIProvider } from '@syncfusion/ej2-interactive-chat';

L10n.load({
    'en-US': {
        'richtexteditor-ui': {
            'aiAssist': 'Ask our assistant',
            'aiPromptPlaceholder': 'Ask about this article'
        }
    }
});

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            locale='en-US'
            [extensions]='extensions'
            [aiAssistSettings]='aiAssistSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, aiAssistExtension];

    public aiAssistSettings: AIAssistSettingsModel = {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' })
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['AIAssist'] };
}
