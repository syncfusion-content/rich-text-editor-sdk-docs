import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, codeBlockExtension, codeBlockList, RichTextEditorUIModel,
    CodeBlockSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [codeBlockSettings]='codeBlockSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, codeBlockExtension];

    public codeBlockSettings: CodeBlockSettingsModel = { defaultLanguage: 'typescript', languages: codeBlockList };
}
