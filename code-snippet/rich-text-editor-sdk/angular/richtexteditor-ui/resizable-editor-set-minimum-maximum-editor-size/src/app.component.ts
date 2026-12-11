import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, resizeExtension, RichTextEditorUIModel, ResizeSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            [resizeSettings]='resizeSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, resizeExtension];

    public resizeSettings: ResizeSettingsModel = { direction: 'both', minHeight: 200, maxHeight: 800, minWidth: 400, maxWidth: '100%' };
}
