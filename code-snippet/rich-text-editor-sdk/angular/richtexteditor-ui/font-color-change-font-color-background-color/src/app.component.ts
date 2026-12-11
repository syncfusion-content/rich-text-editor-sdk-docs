import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, fontColorExtension, backgroundColorExtension,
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
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, fontColorExtension, backgroundColorExtension];

    public toolbarSettings: ToolbarSettingsModel = { items: ['FontColor', 'BackgroundColor'] };
}
