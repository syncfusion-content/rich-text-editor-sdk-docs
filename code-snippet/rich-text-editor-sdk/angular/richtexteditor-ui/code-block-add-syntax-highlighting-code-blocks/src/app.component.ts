import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, codeBlockExtension, codeBlockList,
    CodeBlockLanguageChangeEventArgs, RichTextEditorUIModel, CodeBlockSettingsModel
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

    public codeBlockSettings: CodeBlockSettingsModel = {
        languages: codeBlockList,
        languageChange: (args: CodeBlockLanguageChangeEventArgs) => {
            console.log(`Code block changed from ${args.previousLanguage} to ${args.language}`);
        }
    };
}
