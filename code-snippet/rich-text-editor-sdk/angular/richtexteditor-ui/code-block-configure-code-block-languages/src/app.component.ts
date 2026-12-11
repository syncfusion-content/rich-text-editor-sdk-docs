import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, codeBlockExtension, RichTextEditorUIModel,
    CodeBlockSettingsModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [codeBlockSettings]='codeBlockSettings'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, codeBlockExtension];

    public codeBlockSettings: CodeBlockSettingsModel = {
        languages: [
            { language: 'plaintext', label: 'Plain text' },
            { language: 'typescript', label: 'TypeScript' },
            { language: 'json', label: 'JSON' }
        ]
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['CodeBlock'] };
}
