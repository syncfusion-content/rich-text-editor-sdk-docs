import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, lineHeightExtension, RichTextEditorUIModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [lineHeight]='lineHeight'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, lineHeightExtension];

    public lineHeight: RichTextEditorUIModel['lineHeight'] = {
        items: [
            { text: 'Default', value: 'Default' },
            { text: 'Single', value: '1' },
            { text: 'Relaxed', value: '1.6' },
            { text: 'Double', value: '2' }
        ]
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['LineHeight'] };
}
