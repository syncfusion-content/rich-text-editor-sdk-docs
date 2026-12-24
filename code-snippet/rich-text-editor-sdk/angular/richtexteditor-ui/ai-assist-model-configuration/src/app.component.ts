import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, aiAssistExtension, RichTextEditorUIModel,
    AIAssistSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';
import { OpenAIProvider, ModelInfo } from '@syncfusion/ej2-interactive-chat';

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

    public models: ModelInfo[] = [
        { id: 'fast', name: 'Fast', description: 'Quick answers for short edits' },
        { id: 'large', name: 'Large', description: 'Detailed answers for long documents' }
    ];

    public aiAssistSettings: AIAssistSettingsModel = {
        provider: new OpenAIProvider({ url: 'https://example.com/api/chat' }),
        models: this.models,
        selectedModel: 'fast'
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['AIAssist'] };
}
