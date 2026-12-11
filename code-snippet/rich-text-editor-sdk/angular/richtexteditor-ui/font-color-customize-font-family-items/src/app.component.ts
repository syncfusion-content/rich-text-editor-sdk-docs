import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, fontFamilyExtension, RichTextEditorUIModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [fontFamily]='fontFamily'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, fontFamilyExtension];

    public fontFamily: RichTextEditorUIModel['fontFamily'] = {
        width: '160px',
        items: [
            { text: 'Default', value: 'Default' },
            { text: 'Segoe UI', value: 'Segoe UI' },
            { text: 'Roboto', value: 'Roboto' },
            { text: 'Georgia', value: 'Georgia' }
        ]
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['FontName'] };
}
