import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, toUpperCaseExtension, toLowerCaseExtension,
    RichTextEditorUIModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, toUpperCaseExtension, toLowerCaseExtension];

    public toolbarSettings: ToolbarSettingsModel = { items: ['UpperCase', 'LowerCase'] };
}
