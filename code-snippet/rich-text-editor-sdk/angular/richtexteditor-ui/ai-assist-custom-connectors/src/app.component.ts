import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, aiAssistExtension, RichTextEditorUIModel,
    AIAssistSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';
import { OpenAIProvider, Connector } from '@syncfusion/ej2-interactive-chat';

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

    public connectors: Connector[] = [
        {
            id: 'docs-search',
            name: 'Docs search',
            description: 'Searches the product documentation',
            tools: [{ id: 'search', description: 'Searches the documentation' }]
        }
    ];

    public aiAssistSettings: AIAssistSettingsModel = {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
        connectors: this.connectors,
        allowCustomConnectors: true
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['AIAssist'] };
}
