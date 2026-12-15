import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, standardExtension, RichTextEditorUIModel, DialogSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [dialogSettings]='dialogSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [standardExtension];

    public dialogSettings: DialogSettingsModel = { target: 'body', modalMode: 'Modal', zIndex: 2000 };
}
