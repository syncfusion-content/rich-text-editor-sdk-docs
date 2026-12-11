import { Component } from '@angular/core';
import {
    RichTextEditorUIModule, basicExtension, fullScreenExtension, RichTextEditorUIModel,
    ToolbarSettingsModel
} from '@syncfusion/ej2-angular-richtexteditor-ui';

@Component({
    imports: [RichTextEditorUIModule],
    standalone: true,
    selector: 'app-root',
    template: `
        <ejs-richtexteditor-ui
            [extensions]='extensions'
            fullScreenMode='document'
            [toolbarSettings]='toolbarSettings'>
        </ejs-richtexteditor-ui>`
})
export class AppComponent {
    public extensions: RichTextEditorUIModel['extensions'] = [basicExtension, fullScreenExtension];

    public toolbarSettings: ToolbarSettingsModel = { items: ['Bold', 'Italic', '|', 'FullScreen'] };
}
