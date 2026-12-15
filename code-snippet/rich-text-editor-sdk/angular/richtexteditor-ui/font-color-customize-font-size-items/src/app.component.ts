import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, fontSizeExtension, RichTextEditorUIModel, ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [fontSize]='fontSize'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, fontSizeExtension];

    public fontSize: RichTextEditorUIModel['fontSize'] = {
        width: '80px',
        items: [
            { text: 'Default', value: 'Default' },
            { text: '12', value: '12px' },
            { text: '16', value: '16px' },
            { text: '20', value: '20px' },
            { text: '32', value: '32px' }
        ]
    };

    public toolbarSettings: ToolbarSettingsModel = { items: ['FontSize'] };
}
